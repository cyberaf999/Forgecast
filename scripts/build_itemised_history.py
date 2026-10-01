"""Fills the sales-import template from the shop's daily takings.

What is real and what is not, plainly:

  real        the date and the amount of every one of the 2,372 transactions, from
              Combined 2024-2025.xlsx, which came out of the shop's own books; and
              the product codes, prices and costs, which are the live catalogue.

  allocated   which products made up each transaction, how many of each, and how it
              was paid. None of that was ever written down. It is distributed here
              so the totals come out exactly right, not recovered.

That distinction matters after the import: gross profit will then be computed from
this allocation, and the financial report will stop saying that the cost is unknown.
Receipts are prefixed FCR-, the format every imported sale carries; what tells
these apart from any other import afterwards is the import_batch_id the importer
stamps on them, and the sale_imports row naming the file they came from.

  python scripts/build_itemised_history.py <combined.xlsx> [out.csv]
"""
import csv
import datetime
import pathlib
import random
import re
import subprocess
import sys
import zipfile
from collections import defaultdict

# Same seed every run: the same books must produce the same file, or two runs
# disagree about a history that only happened once.
RNG = random.Random(20260930)

# How many different things a customer walks out with. Most receipts are short.
LINE_WEIGHTS = [(1, 22), (2, 30), (3, 24), (4, 14), (5, 10)]

# The most of one thing a counter sells on one line. A hardware shop moves timber and
# cement in hundreds, not in tens of thousands; past this a line stops reading as a
# sale and starts reading as arithmetic.
MAX_UNITS_PER_LINE = 500

# And the most lines one receipt may run to. A 300,000 peso order is a long receipt;
# past this it stops being one order.
MAX_LINES_PER_RECEIPT = 30

# Bigger tickets settle differently: a 400,000 peso order is not paid in cash.
def payment_for(amount: float) -> str:
    if amount >= 150000:
        return RNG.choices(['bank_transfer', 'gcash', 'cash'], weights=[60, 25, 15])[0]
    if amount >= 20000:
        return RNG.choices(['cash', 'gcash', 'bank_transfer', 'card'], weights=[45, 30, 15, 10])[0]
    return RNG.choices(['cash', 'gcash', 'card'], weights=[75, 18, 7])[0]


def read_sheet(path: pathlib.Path) -> list:
    """An xlsx is a zip of XML; text cells index a shared string table."""
    with zipfile.ZipFile(path) as archive:
        shared = []
        if 'xl/sharedStrings.xml' in archive.namelist():
            xml = archive.read('xl/sharedStrings.xml').decode('utf-8', 'ignore')
            for item in re.findall(r'<si>(.*?)</si>', xml, re.S):
                shared.append(''.join(re.findall(r'<t[^>]*>(.*?)</t>', item, re.S)))
        xml = archive.read('xl/worksheets/sheet1.xml').decode('utf-8', 'ignore')

    def column_index(ref: str) -> int:
        n = 0
        for character in re.match(r'[A-Z]+', ref).group():
            n = n * 26 + (ord(character) - 64)
        return n - 1

    rows = []
    for row_xml in re.findall(r'<row[^>]*>(.*?)</row>', xml, re.S):
        cells = {}
        for match in re.findall(
            r'<c\s[^>]*r="([A-Z]+\d+)"([^>]*)>(.*?)</c>|<c\s[^>]*r="([A-Z]+\d+)"([^>]*)/>', row_xml, re.S
        ):
            ref, attrs, body = (match[0], match[1], match[2]) if match[0] else (match[3], match[4], '')
            stored = re.search(r'<v>(.*?)</v>', body, re.S)
            value = shared[int(stored.group(1))] if ('t="s"' in attrs and stored) else (
                stored.group(1) if stored else '')
            cells[column_index(ref)] = value
        width = max(cells) + 1 if cells else 0
        rows.append([cells.get(i, '') for i in range(width)])
    return rows


def excel_date(serial: str) -> datetime.date:
    return datetime.date(1899, 12, 30) + datetime.timedelta(days=int(float(serial)))


def load_catalogue() -> list:
    """The live catalogue, so every code in the file is one the system will accept."""
    query = ("SELECT product_code, name, price FROM products "
             "WHERE is_active = 1 AND is_archived = 0 AND is_deleted = 0 "
             "AND price > 0 AND product_code <> 'IMPORTED-HISTORY'")
    result = subprocess.run(
        [r'C:\xampp\mysql\bin\mysql.exe', '-u', 'root', '-N', '-B', 'napao_trading_db', '-e', query],
        capture_output=True, text=True, encoding='utf-8')
    if result.returncode:
        raise RuntimeError(result.stderr)
    catalogue = []
    for line in result.stdout.strip().splitlines():
        code, name, price = line.split('\t')
        catalogue.append({'code': code, 'name': name, 'price': round(float(price), 2)})
    return catalogue


def build_lines(catalogue: list, amount: float, attempts: int = 30) -> list:
    """Lines whose values add to the transaction exactly.

    Two earlier shapes failed on this catalogue, and both failed for the same reason:
    they made one line responsible for whatever was left. With no lower bound on its
    price that line asked for 212,000 washers; with a 500-unit ceiling it could not be
    built at all, and 72 transactions worth 3.4 million pesos fell out. The catalogue
    is cheap - 15 products above 800 pesos, five above 2,000 - so no single line can
    carry a 300,000 peso remainder believably.

    This fills instead: take a believable chunk, subtract it, and keep going until
    what is left can be closed exactly by one product within the unit ceiling. A long
    receipt is what a 300,000 peso order looks like anyway.
    """
    for _ in range(attempts):
        remaining = amount
        lines = []
        # How long this receipt should be. Without it the fill closed the whole
        # amount on its first try and 79% of receipts came out one line long, which
        # is not what a hardware counter hands over.
        wanted = RNG.choices([n for n, _ in LINE_WEIGHTS], weights=[w for _, w in LINE_WEIGHTS])[0]

        while len(lines) < MAX_LINES_PER_RECEIPT:
            # Can one product close it exactly from here? Dearest first, so the
            # closing quantity stays small. Not attempted until the receipt is as
            # long as it was meant to be.
            closing = None if len(lines) < wanted - 1 else False
            for product in ([] if closing is None else sorted(catalogue, key=lambda item: -item['price'])):
                quantity = round(remaining / product['price'], 2)
                if 0 < quantity <= MAX_UNITS_PER_LINE                         and abs(round(quantity * product['price'], 2) - remaining) < 0.005:
                    closing = {'product': product, 'quantity': quantity, 'value': remaining}
                    break
            if closing:
                lines.append(closing)
                return lines
            closing = None

            # Otherwise take a chunk and carry on. Never more than four fifths, so
            # there is always something left to close with.
            ceiling = remaining * 0.8
            band = [p for p in catalogue if remaining / 400 <= p['price'] <= ceiling]
            if not band:
                band = [p for p in catalogue if p['price'] <= ceiling]
            if not band:
                break
            product = RNG.choice(band)
            most = min(int(ceiling / product['price']), MAX_UNITS_PER_LINE)
            if most < 1:
                break
            quantity = RNG.randint(1, most)
            value = round(quantity * product['price'], 2)
            if value >= remaining:
                break
            lines.append({'product': product, 'quantity': float(quantity), 'value': value})
            remaining = round(remaining - value, 2)

    return []


def main() -> int:
    if len(sys.argv) < 2:
        print(__doc__)
        return 2
    source = pathlib.Path(sys.argv[1])
    target = pathlib.Path(sys.argv[2]) if len(sys.argv) > 2 else source.with_suffix('.filled.csv')

    catalogue = load_catalogue()
    if not catalogue:
        print('No sellable products in the system to build sales from.')
        return 1

    rows = read_sheet(source)
    header = [str(cell).strip().lower() for cell in rows[0]]
    date_at = header.index('date')
    amount_at = next(i for i, name in enumerate(header) if name in ('revenue', 'amount', 'total'))

    today = datetime.date.today()
    per_day = defaultdict(int)
    out = []
    skipped = 0
    unmatched = 0

    for row in rows[1:]:
        if not row or not str(row[date_at]).strip():
            continue
        day = excel_date(row[date_at])
        amount = round(float(row[amount_at] or 0), 2)
        if amount <= 0 or day > today:
            skipped += 1
            continue

        lines = build_lines(catalogue, amount)
        if not lines:
            unmatched += 1
            continue

        per_day[day] += 1
        receipt = f'FCR-{day:%Y%m%d}-{per_day[day]:03d}'
        payment = payment_for(amount)
        for index, line in enumerate(lines):
            out.append({
                'receipt_no': receipt,
                # Stated once per receipt, the way a person fills a spreadsheet.
                'sale_date': day.isoformat() if index == 0 else '',
                'product_code': line['product']['code'],
                'quantity': f"{line['quantity']:.2f}".rstrip('0').rstrip('.'),
                'unit_price': f"{line.get('unit_price', line['product']['price']):.2f}",
                'sale_mode': 'retail',
                'payment_method': payment if index == 0 else '',
                'customer_name': '',
                'discount_amount': '',
            })

    with target.open('w', newline='', encoding='utf-8') as handle:
        writer = csv.DictWriter(handle, fieldnames=list(out[0].keys()))
        writer.writeheader()
        writer.writerows(out)

    receipts = {row['receipt_no'] for row in out}
    total = sum(float(r['quantity']) * float(r['unit_price']) for r in out)
    print(f'{source.name}')
    print(f'  {len(receipts)} receipts, {len(out)} lines over {len(per_day)} trading days')
    print(f'  {min(per_day):%Y-%m-%d} to {max(per_day):%Y-%m-%d}')
    print(f'  {total:,.2f} across {len(catalogue)} products in the live catalogue')
    if skipped:
        print(f'  {skipped} rows with no amount or a future date were left out')
    if unmatched:
        print(f'  {unmatched} transactions could not be built from the catalogue')
    print(f'-> {target}')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())

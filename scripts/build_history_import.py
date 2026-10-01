"""Turns the shop's old daily takings into a file the sales import can read.

The books before this system are a date and an amount per transaction - no receipt
number, no product, no quantity. The import needs all four, so three of them are
made up here, and the made-up ones are made obvious rather than plausible:

  product   IMPORTED-HISTORY, "Past Sale (item detail not recorded)". It will show
            in the top-ten items chart under that name, which is the honest version
            of a chart built on data that has no items in it.
  quantity  1. One line, one transaction; there is nothing to count.
  receipt   IMP-<date>-<n>, so it is plainly not a till receipt and cannot collide
            with one.

The amount is the only real number, and it is carried through untouched apart from
rounding to centavos.

It writes a CSV rather than rows in the database on purpose. That file goes through
Import Past Sales like any other - same validation, same preview, same batch that
can be taken back out - instead of a one-off script nobody will ever check again.

  python scripts/build_history_import.py <source.xlsx> [out.csv]
"""
import csv
import datetime
import pathlib
import re
import sys
import zipfile
from collections import defaultdict

PLACEHOLDER = 'IMPORTED-HISTORY'


def read_sheet(path: pathlib.Path) -> list:
    """An xlsx is a zip of XML; text cells are indexes into a shared string table."""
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
            if 't="s"' in attrs and stored:
                value = shared[int(stored.group(1))]
            else:
                value = stored.group(1) if stored else ''
            cells[column_index(ref)] = value
        width = max(cells) + 1 if cells else 0
        rows.append([cells.get(i, '') for i in range(width)])
    return rows


def excel_date(serial: str) -> datetime.date:
    """Excel counts days from 1899-12-30 on Windows."""
    return datetime.date(1899, 12, 30) + datetime.timedelta(days=int(float(serial)))


def main() -> int:
    if len(sys.argv) < 2:
        print(__doc__)
        return 2

    source = pathlib.Path(sys.argv[1])
    target = pathlib.Path(sys.argv[2]) if len(sys.argv) > 2 else source.with_suffix('.import.csv')

    rows = read_sheet(source)
    header = [str(cell).strip().lower() for cell in rows[0]]
    try:
        date_at = header.index('date')
        amount_at = next(i for i, name in enumerate(header) if name in ('revenue', 'amount', 'total'))
    except (ValueError, StopIteration):
        print(f'Expected a Date column and a Revenue column; found {rows[0]}')
        return 1

    per_day = defaultdict(int)
    out = []
    skipped_zero = 0
    today = datetime.date.today()
    future = 0

    for row in rows[1:]:
        if not row or not str(row[date_at]).strip():
            continue
        day = excel_date(row[date_at])
        amount = round(float(row[amount_at] or 0), 2)
        # A transaction of nothing is not a transaction; those days are simply absent,
        # and the forecast already reads an absent day as a quiet one.
        if amount <= 0:
            skipped_zero += 1
            continue
        if day > today:
            future += 1
            continue
        per_day[day] += 1
        out.append({
            'receipt_no': f'IMP-{day:%Y%m%d}-{per_day[day]:03d}',
            'sale_date': day.isoformat(),
            'product_code': PLACEHOLDER,
            'quantity': '1',
            'unit_price': f'{amount:.2f}',
            'sale_mode': 'retail',
            'payment_method': 'cash',
            'customer_name': '',
            'discount_amount': '',
        })

    receipts = {row['receipt_no'] for row in out}
    assert len(receipts) == len(out), 'receipt numbers collided'

    with target.open('w', newline='', encoding='utf-8') as handle:
        writer = csv.DictWriter(handle, fieldnames=list(out[0].keys()))
        writer.writeheader()
        writer.writerows(out)

    total = sum(float(row['unit_price']) for row in out)
    print(f'{source.name}')
    print(f'  {len(out)} transactions over {len(per_day)} trading days')
    print(f'  {min(per_day):%Y-%m-%d} to {max(per_day):%Y-%m-%d}')
    print(f'  total {total:,.2f}')
    if skipped_zero:
        print(f'  {skipped_zero} rows with no amount were left out')
    if future:
        print(f'  {future} rows dated after today were left out')
    print(f'-> {target}')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())

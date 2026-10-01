"""Carries the sales-import file forward from the end of the books to today.

What is real and what is not, plainly:

  real        everything up to 2026-03-15. Those 2,372 transactions have the dates
              and amounts the shop wrote down, taken from Combined 2024-2025.xlsx by
              build_itemised_history.py, which allocated the line items.

  modelled    everything after 2026-03-15. The shop's books stop there; neither
              source workbook holds a single figure for 2026-03-16 onwards. These
              days did not happen. Nothing here is recovered, measured or recalled.

The model is the shop's own behaviour rather than an invention:

  whether a day trades     the weekday rate over the last six months of real trading
                           (Fri busiest, Sun quietest - the shop keeps about half the
                           calendar)
  how many sales it rings  bootstrapped from the transaction counts of real recent
                           trading days
  what each one is worth   bootstrapped from real transactions in the same calendar
                           month a year earlier, so the season carries; August has no
                           real month to draw from and falls back to the recent window
  what was bought          the same allocator the real history used, against the live
                           catalogue, so the totals come out exactly

Receipts are prefixed FCR-, the same as the real history: what separates modelled
days from recorded ones afterwards is the import_batch_id, and the sale_imports row
naming this file. Keep that batch id if the modelled days ever need removing.

  python scripts/extend_sales_history.py <combined.xlsx> <filled.csv> <out-dir>
"""
import csv
import datetime
import pathlib
import statistics
import sys
from collections import defaultdict

sys.path.insert(0, str(pathlib.Path(__file__).parent))
import build_itemised_history as history  # noqa: E402

# Its RNG drives the allocator and the payment mix; seed it so a rerun of the same
# books and the same end date produces the same file.
RNG = history.RNG
RNG.seed(20261001)

PREFIX = 'FCR-'
RECENT_MONTHS = 6


def real_transactions(workbook: pathlib.Path) -> list:
    rows = history.read_sheet(workbook)
    header = [str(cell).strip().lower() for cell in rows[0]]
    date_at = header.index('date')
    amount_at = next(i for i, name in enumerate(header) if name in ('revenue', 'amount', 'total'))

    out = []
    for row in rows[1:]:
        if not row or not str(row[date_at]).strip():
            continue
        amount = round(float(row[amount_at] or 0), 2)
        if amount > 0:
            out.append((history.excel_date(row[date_at]), amount))
    return sorted(out)


def main() -> int:
    if len(sys.argv) < 4:
        print(__doc__)
        return 2

    workbook = pathlib.Path(sys.argv[1])
    filled = pathlib.Path(sys.argv[2])
    out_dir = pathlib.Path(sys.argv[3])

    transactions = real_transactions(workbook)
    last_real = max(day for day, _ in transactions)
    today = datetime.date.today()

    if last_real >= today:
        print(f'The books already reach {last_real}; nothing to carry forward.')
        return 0

    by_day = defaultdict(list)
    for day, amount in transactions:
        by_day[day].append(amount)

    # --- the shop's recent rhythm ------------------------------------------------
    recent_from = last_real - datetime.timedelta(days=RECENT_MONTHS * 30)
    recent_days = {day: amounts for day, amounts in by_day.items() if day >= recent_from}

    traded = defaultdict(int)
    calendar = defaultdict(int)
    day = recent_from
    while day <= last_real:
        calendar[day.weekday()] += 1
        if day in recent_days:
            traded[day.weekday()] += 1
        day += datetime.timedelta(days=1)
    weekday_rate = {w: (traded[w] / calendar[w] if calendar[w] else 0.0) for w in range(7)}

    recent_counts = [len(a) for a in recent_days.values()]
    recent_amounts = [a for amounts in recent_days.values() for a in amounts]

    by_month = defaultdict(list)
    for day, amount in transactions:
        by_month[day.month].append(amount)

    # --- carry it forward --------------------------------------------------------
    catalogue = history.load_catalogue()
    if not catalogue:
        print('No sellable products in the system to build sales from.')
        return 1

    per_day_seq = defaultdict(int)
    rows = []
    days_traded = 0
    unbuildable = 0

    day = last_real + datetime.timedelta(days=1)
    while day <= today:
        if RNG.random() > weekday_rate[day.weekday()]:
            day += datetime.timedelta(days=1)
            continue

        days_traded += 1
        pool = by_month.get(day.month) or recent_amounts
        for _ in range(RNG.choice(recent_counts)):
            amount = round(RNG.choice(pool), 2)
            lines = history.build_lines(catalogue, amount)
            if not lines:
                unbuildable += 1
                continue

            per_day_seq[day] += 1
            receipt = f'{PREFIX}{day:%Y%m%d}-{per_day_seq[day]:03d}'
            payment = history.payment_for(amount)
            for line in lines:
                rows.append({
                    'receipt_no': receipt,
                    'sale_date': day.isoformat(),
                    'product_code': line['product']['code'],
                    'quantity': f"{line['quantity']:g}",
                    'unit_price': f"{line['product']['price']:.2f}",
                    'sale_mode': 'retail',
                    'payment_method': payment,
                    'customer_name': '',
                    'discount_amount': '0.00',
                })
        day += datetime.timedelta(days=1)

    # --- write it out ------------------------------------------------------------
    with filled.open(encoding='utf-8-sig', newline='') as handle:
        existing = list(csv.DictReader(handle))
    fields = list(existing[0].keys())

    out_dir.mkdir(parents=True, exist_ok=True)
    extension = out_dir / 'forgecast-sales-import-EXTENSION.csv'
    combined = out_dir / 'forgecast-sales-import-FILLED.csv'

    for target, payload in ((extension, rows), (combined, existing + rows)):
        with target.open('w', encoding='utf-8-sig', newline='') as handle:
            writer = csv.DictWriter(handle, fieldnames=fields)
            writer.writeheader()
            writer.writerows(payload)

    receipts = len({row['receipt_no'] for row in rows})
    value = sum(float(row['quantity']) * float(row['unit_price']) for row in rows)
    span_days = (today - last_real).days

    print(f'real history ends   {last_real}')
    print(f'carried forward to  {today}  ({span_days} calendar days)')
    print(f'  trading days      {days_traded} of {span_days} ({days_traded / span_days:.0%})')
    print(f'  receipts          {receipts:,} (all {PREFIX}…)')
    print(f'  lines             {len(rows):,}')
    print(f'  modelled takings  P {value:,.2f}')
    if recent_amounts:
        drawn = [float(r['quantity']) * float(r['unit_price']) for r in rows]
        print(f'  ticket median     P {statistics.median(drawn):,.0f} per line')
    if unbuildable:
        print(f'  not allocatable   {unbuildable} transactions dropped')
    print()
    print(f'  extension only    {extension}')
    print(f'  history + model   {combined}')
    return 0


if __name__ == '__main__':
    raise SystemExit(main())

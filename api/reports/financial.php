<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

require_method('GET');
require_auth('manager');

/**
 * An income statement for a period: what came in, what it cost, what was spent.
 *
 * The one thing this report must not do is invent a margin. Most of this shop's
 * recorded sales came in as history from the books, where the takings were written
 * down but not what was sold, so those lines carry no cost at all. Subtracting a
 * cost of zero would report every peso of a two-year history as profit - a hundred
 * per cent margin on a hardware counter, and the largest number on a page headed
 * "financial report".
 *
 * So revenue is split by whether the line's cost is known, gross profit is computed
 * on the costed part alone, and the rest is reported as revenue whose margin nobody
 * can state. The split is a figure in the response, not a footnote: a reader who
 * takes only the totals still cannot be misled.
 */

$parseDate = static function (string $value): ?DateTimeImmutable {
    $date = DateTimeImmutable::createFromFormat('!Y-m-d', $value);
    return $date && $date->format('Y-m-d') === $value ? $date : null;
};

$today = new DateTimeImmutable('today');
$period = strtolower(trim((string) ($_GET['period'] ?? 'month')));
if (!in_array($period, ['month', 'quarter', 'year', 'all', 'custom'], true)) {
    json_response(['success' => false, 'message' => 'Please select a valid reporting period.'], 422);
}

$earliest = db()->query('SELECT MIN(DATE(sale_date)) FROM sales')->fetchColumn();
$start = match ($period) {
    'month' => $today->modify('first day of this month'),
    'quarter' => $today->modify('-2 months')->modify('first day of this month'),
    'year' => $today->modify('first day of January this year'),
    'all' => $earliest ? new DateTimeImmutable((string) $earliest) : $today,
    default => $today->modify('first day of this month'),
};
$end = $today;

if ($period === 'custom') {
    $start = $parseDate((string) ($_GET['start_date'] ?? ''));
    $end = $parseDate((string) ($_GET['end_date'] ?? ''));
    if (!$start || !$end) {
        json_response(['success' => false, 'message' => 'Please select a valid custom date range.'], 422);
    }
    if ($start > $end) {
        json_response(['success' => false, 'message' => 'Start date cannot be later than end date.'], 422);
    }
    if ($end > $today) {
        json_response(['success' => false, 'message' => 'The range cannot end in the future.'], 422);
    }
}

$from = $start->format('Y-m-d 00:00:00');
$until = $end->modify('+1 day')->format('Y-m-d 00:00:00');

$money = static fn (float $value): string => number_format(round($value, 2), 2, '.', '');

// --- what was sold ----------------------------------------------------------------
// A line is costed when its snapshot is above zero. The snapshot is taken at the
// moment of sale, so a product whose cost changed later does not rewrite history.
$sales = db()->prepare(
    'SELECT
        COALESCE(SUM(si.subtotal), 0)                         AS gross_sales,
        COALESCE(SUM(si.discount_amount), 0)                  AS discounts,
        COALESCE(SUM(si.net_subtotal), 0)                     AS net_sales,
        COALESCE(SUM(CASE WHEN si.cost_per_unit_snapshot > 0
                          THEN si.net_subtotal ELSE 0 END), 0) AS costed_revenue,
        COALESCE(SUM(CASE WHEN si.cost_per_unit_snapshot > 0
                          THEN si.quantity * si.cost_per_unit_snapshot ELSE 0 END), 0) AS cost_of_goods,
        COALESCE(SUM(CASE WHEN si.cost_per_unit_snapshot <= 0
                          THEN si.net_subtotal ELSE 0 END), 0) AS uncosted_revenue,
        COUNT(DISTINCT s.id)                                   AS sale_count,
        COUNT(*)                                               AS line_count,
        SUM(CASE WHEN si.cost_per_unit_snapshot <= 0 THEN 1 ELSE 0 END) AS uncosted_lines
     FROM sale_items si
     JOIN sales s ON s.id = si.sale_id
     WHERE s.sale_date >= :from AND s.sale_date < :until'
);
$sales->execute(['from' => $from, 'until' => $until]);
$sold = $sales->fetch() ?: [];

// --- what came back ---------------------------------------------------------------
// return_items keeps no cost of its own, so the cost of a returned line is the cost
// the sale recorded for it. A return of an uncosted line takes revenue back out and
// no cost with it, which is the same asymmetry as the sale itself.
$returns = db()->prepare(
    'SELECT
        COALESCE(SUM(ri.subtotal), 0) AS returned,
        COALESCE(SUM(CASE WHEN si.cost_per_unit_snapshot > 0
                          THEN ri.subtotal ELSE 0 END), 0) AS returned_costed_revenue,
        COALESCE(SUM(CASE WHEN si.cost_per_unit_snapshot > 0
                          THEN ri.quantity * si.cost_per_unit_snapshot ELSE 0 END), 0) AS returned_cost,
        COUNT(DISTINCT r.id) AS return_count
     FROM return_items ri
     JOIN returns r ON r.id = ri.return_id
     JOIN sale_items si ON si.id = ri.sale_item_id
     WHERE r.created_at >= :from AND r.created_at < :until'
);
$returns->execute(['from' => $from, 'until' => $until]);
$returned = $returns->fetch() ?: [];

// --- what was spent ---------------------------------------------------------------
// A voided expense is one the shop decided had not happened, so it is not spending.
$expenses = db()->prepare(
    'SELECT category, COALESCE(SUM(amount), 0) AS amount, COUNT(*) AS entries
     FROM expenses
     WHERE deleted_at IS NULL AND expense_date >= :from AND expense_date <= :until
     GROUP BY category
     ORDER BY amount DESC'
);
$expenses->execute(['from' => $start->format('Y-m-d'), 'until' => $end->format('Y-m-d')]);

$expenseRows = [];
$expenseTotal = 0.0;
foreach ($expenses->fetchAll() as $row) {
    $amount = (float) $row['amount'];
    $expenseTotal += $amount;
    $expenseRows[] = [
        'category' => (string) $row['category'],
        'amount' => $money($amount),
        'entries' => (int) $row['entries'],
    ];
}

// --- the statement ----------------------------------------------------------------
$grossSales = (float) ($sold['gross_sales'] ?? 0);
$discounts = (float) ($sold['discounts'] ?? 0);
$returnedAmount = (float) ($returned['returned'] ?? 0);
$netSales = (float) ($sold['net_sales'] ?? 0) - $returnedAmount;

$costedRevenue = (float) ($sold['costed_revenue'] ?? 0) - (float) ($returned['returned_costed_revenue'] ?? 0);
$costOfGoods = (float) ($sold['cost_of_goods'] ?? 0) - (float) ($returned['returned_cost'] ?? 0);
$uncostedRevenue = (float) ($sold['uncosted_revenue'] ?? 0)
    - ($returnedAmount - (float) ($returned['returned_costed_revenue'] ?? 0));

$grossProfit = $costedRevenue - $costOfGoods;
$netIncome = $grossProfit - $expenseTotal;

$lineCount = (int) ($sold['line_count'] ?? 0);
$uncostedLines = (int) ($sold['uncosted_lines'] ?? 0);

// --- month by month ---------------------------------------------------------------
$monthly = db()->prepare(
    'SELECT
        DATE_FORMAT(s.sale_date, "%Y-%m") AS month,
        COALESCE(SUM(si.net_subtotal), 0) AS net_sales,
        COALESCE(SUM(CASE WHEN si.cost_per_unit_snapshot > 0
                          THEN si.net_subtotal - (si.quantity * si.cost_per_unit_snapshot)
                          ELSE 0 END), 0) AS gross_profit,
        COALESCE(SUM(CASE WHEN si.cost_per_unit_snapshot <= 0
                          THEN si.net_subtotal ELSE 0 END), 0) AS uncosted_revenue
     FROM sale_items si
     JOIN sales s ON s.id = si.sale_id
     WHERE s.sale_date >= :from AND s.sale_date < :until
     GROUP BY DATE_FORMAT(s.sale_date, "%Y-%m")
     ORDER BY month ASC'
);
$monthly->execute(['from' => $from, 'until' => $until]);

$months = [];
foreach ($monthly->fetchAll() as $row) {
    $months[] = [
        'month' => (string) $row['month'],
        'net_sales' => $money((float) $row['net_sales']),
        'gross_profit' => $money((float) $row['gross_profit']),
        'uncosted_revenue' => $money((float) $row['uncosted_revenue']),
    ];
}

json_response([
    'success' => true,
    'period' => $period,
    'range' => ['start_date' => $start->format('Y-m-d'), 'end_date' => $end->format('Y-m-d')],
    'revenue' => [
        'gross_sales' => $money($grossSales),
        'discounts' => $money($discounts),
        'returns' => $money($returnedAmount),
        'net_sales' => $money($netSales),
        'sale_count' => (int) ($sold['sale_count'] ?? 0),
        'return_count' => (int) ($returned['return_count'] ?? 0),
    ],
    // The honest part. Everything below is computed on costed_revenue alone.
    'cost_coverage' => [
        'costed_revenue' => $money($costedRevenue),
        'uncosted_revenue' => $money($uncostedRevenue),
        'uncosted_share' => $netSales > 0 ? round($uncostedRevenue / $netSales, 4) : 0.0,
        'lines' => $lineCount,
        'uncosted_lines' => $uncostedLines,
        'complete' => $uncostedLines === 0,
    ],
    'profit' => [
        'costed_revenue' => $money($costedRevenue),
        'cost_of_goods' => $money($costOfGoods),
        'gross_profit' => $money($grossProfit),
        'gross_margin' => $costedRevenue > 0 ? round($grossProfit / $costedRevenue, 4) : 0.0,
        'expenses' => $money($expenseTotal),
        'net_income' => $money($netIncome),
        // Said plainly, because a net income that quietly leaves out most of the
        // revenue is the kind of number a reader carries away wrong.
        'basis' => $uncostedLines === 0
            ? 'All sales in this period have a recorded cost.'
            : 'Gross profit and net income cover only the sales with a recorded cost.',
    ],
    'expenses' => ['total' => $money($expenseTotal), 'by_category' => $expenseRows],
    'monthly' => $months,
]);

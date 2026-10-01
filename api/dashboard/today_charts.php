<?php

declare(strict_types=1);

/**
 * The three things the dashboard charts for today, in one request.
 *
 *   - the ten products that moved most
 *   - the ten categories that moved most
 *   - how many sales were rung up at retail, and how many at wholesale
 *
 * One endpoint rather than three, because all three answer the same question about
 * the same day: three requests could return three different days if one crossed
 * midnight, and the charts would disagree with each other on screen.
 *
 * Every figure is net of returns, the way the rankings already are. A product sold
 * and then returned did not move, and a chart that says it did would send someone to
 * reorder it.
 */

require_once __DIR__ . '/../bootstrap.php';

require_method('GET');
require_auth('manager');

$period = strtolower(trim((string) ($_GET['period'] ?? 'today')));
$mode = strtolower(trim((string) ($_GET['mode'] ?? 'all')));

if (!in_array($period, ['today', '7_days', '30_days', 'all_time'], true)) {
    json_response(['success' => false, 'message' => 'Please select a valid period.'], 422);
}

if (!in_array($mode, ['all', 'retail', 'wholesale'], true)) {
    json_response(['success' => false, 'message' => 'Please select a valid sale type.'], 422);
}

/**
 * Returned quantities and amounts per sale line, so every total below is net.
 * Kept as one string because all three queries join it.
 */
const TODAY_RETURNS_JOIN = '
    LEFT JOIN (
        SELECT
            sale_item_id,
            SUM(quantity) AS returned_quantity,
            SUM(stock_quantity) AS returned_stock_quantity,
            SUM(subtotal) AS returned_amount
        FROM return_items
        GROUP BY sale_item_id
    ) return_totals ON return_totals.sale_item_id = si.id';

try {
    $today = new DateTimeImmutable('today');
    $params = [];
    $startDate = null;

    if ($period !== 'all_time') {
        $days = match ($period) {
            'today' => 0,
            '7_days' => 6,
            default => 29,
        };
        $startDate = $today->modify('-' . $days . ' days')->format('Y-m-d');
        $params['start_date'] = $startDate;
    }

    // The window every chart shares. Built once so none of them can drift.
    $window = $startDate === null ? '' : ' WHERE DATE(s.sale_date) >= :start_date';
    $modeFilter = $mode === 'all' ? '' : ($window === '' ? ' WHERE' : ' AND') . ' si.sale_mode = :sale_mode';
    $filtered = $window . $modeFilter;
    $filteredParams = $params;
    if ($mode !== 'all') {
        $filteredParams['sale_mode'] = $mode;
    }

    // --- the ten products that moved most today -------------------------------
    $items = db()->prepare(
        'SELECT
            si.product_id,
            MAX(si.product_code) AS product_code,
            MAX(si.product_name) AS product_name,
            MAX(si.stock_unit) AS selling_unit,
            SUM(GREATEST(si.stock_quantity - COALESCE(return_totals.returned_stock_quantity, 0), 0)) AS quantity,
            SUM(GREATEST(si.net_subtotal - COALESCE(return_totals.returned_amount, 0), 0)) AS sales
         FROM sale_items si
         INNER JOIN sales s ON s.id = si.sale_id' . TODAY_RETURNS_JOIN . $filtered . '
         GROUP BY si.product_id
         HAVING quantity > 0.005
         ORDER BY quantity DESC, sales DESC, product_name ASC
         LIMIT 10'
    );
    $items->execute($filteredParams);

    $topItems = [];
    foreach ($items->fetchAll() as $index => $row) {
        $topItems[] = [
            'rank' => $index + 1,
            'product_id' => (int) $row['product_id'],
            'product_code' => (string) ($row['product_code'] ?? ''),
            'product_name' => (string) ($row['product_name'] ?? ''),
            'selling_unit' => (string) ($row['selling_unit'] ?? ''),
            'quantity' => number_format((float) $row['quantity'], 2, '.', ''),
            'sales' => number_format((float) $row['sales'], 2, '.', ''),
        ];
    }

    // --- the ten categories that moved most today -----------------------------
    // The category comes from the product as it stands now: sale_items keeps a
    // snapshot of the name and code but not of the category. Renaming a category
    // that has products in it is refused, so a past day cannot silently move
    // between categories; moving a product between them does change history, which
    // is the right answer for "what sells in this category" and the wrong one for
    // an audit. The audit is the sale itself.
    $categories = db()->prepare(
        'SELECT
            COALESCE(NULLIF(TRIM(p.category), ""), "Uncategorised") AS category,
            COUNT(DISTINCT si.product_id) AS product_count,
            SUM(GREATEST(si.stock_quantity - COALESCE(return_totals.returned_stock_quantity, 0), 0)) AS quantity,
            SUM(GREATEST(si.net_subtotal - COALESCE(return_totals.returned_amount, 0), 0)) AS sales
         FROM sale_items si
         INNER JOIN sales s ON s.id = si.sale_id
         INNER JOIN products p ON p.id = si.product_id' . TODAY_RETURNS_JOIN . $filtered . '
         GROUP BY category
         HAVING quantity > 0.005
         ORDER BY quantity DESC, sales DESC, category ASC
         LIMIT 10'
    );
    $categories->execute($filteredParams);

    $topCategories = [];
    foreach ($categories->fetchAll() as $index => $row) {
        $topCategories[] = [
            'rank' => $index + 1,
            'category' => (string) $row['category'],
            'product_count' => (int) $row['product_count'],
            'quantity' => number_format((float) $row['quantity'], 2, '.', ''),
            'sales' => number_format((float) $row['sales'], 2, '.', ''),
        ];
    }

    // --- retail against wholesale, by the number of sales ---------------------
    // Counted over distinct sales, not over lines, because the question is how many
    // times the till was rung up. The cashier keeps one sale type per cart, so a
    // sale falls on one side; were a mixed cart ever possible it would be counted
    // on both, and the totals below would say so by not adding up.
    $counts = db()->prepare(
        'SELECT
            si.sale_mode,
            COUNT(DISTINCT s.id) AS sale_count,
            SUM(GREATEST(si.stock_quantity - COALESCE(return_totals.returned_stock_quantity, 0), 0)) AS quantity,
            SUM(GREATEST(si.net_subtotal - COALESCE(return_totals.returned_amount, 0), 0)) AS sales
         FROM sale_items si
         INNER JOIN sales s ON s.id = si.sale_id' . TODAY_RETURNS_JOIN . $window . '
         GROUP BY si.sale_mode'
    );
    $counts->execute($params);

    $saleTypes = [
        'retail' => ['label' => 'Retail', 'sale_count' => 0, 'quantity' => '0.00', 'sales' => '0.00'],
        'wholesale' => ['label' => 'Wholesale', 'sale_count' => 0, 'quantity' => '0.00', 'sales' => '0.00'],
    ];
    foreach ($counts->fetchAll() as $row) {
        // Not $mode: that is the filter this request was made with, and the loop
        // would have overwritten it before the response below could report it.
        $rowMode = (string) $row['sale_mode'];
        if (!isset($saleTypes[$rowMode])) {
            continue;
        }
        $saleTypes[$rowMode]['sale_count'] = (int) $row['sale_count'];
        $saleTypes[$rowMode]['quantity'] = number_format((float) $row['quantity'], 2, '.', '');
        $saleTypes[$rowMode]['sales'] = number_format((float) $row['sales'], 2, '.', '');
    }

    // how many sales in all, so the two bars can be checked against the period's
    // total. Like the bars themselves, it ignores the sale-type filter.
    $totalStatement = db()->prepare('SELECT COUNT(*) FROM sales s'
        . ($startDate === null ? '' : ' WHERE DATE(s.sale_date) >= :start_date'));
    $totalStatement->execute($params);
    $distinctSales = (int) $totalStatement->fetchColumn();

    json_response([
        'success' => true,
        'period' => $period,
        'mode' => $mode,
        'date' => $today->format('Y-m-d'),
        // What the charts actually cover, so the screen can say so rather than
        // assuming the filter it sent is the whole story.
        'range' => [
            'start_date' => $startDate,
            'end_date' => $today->format('Y-m-d'),
        ],
        'items' => $topItems,
        'categories' => $topCategories,
        'sale_types' => array_values(array_map(
            static fn (string $saleMode, array $row): array => ['mode' => $saleMode] + $row,
            array_keys($saleTypes),
            $saleTypes
        )),
        'total_sales' => $distinctSales,
    ]);
} catch (Throwable $exception) {
    server_error($exception, 'Failed to load today\'s charts.');
}

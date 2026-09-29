<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

require_method('GET');
require_auth('manager');

$period = strtolower(trim((string) ($_GET['period'] ?? '30_days')));
$mode = strtolower(trim((string) ($_GET['mode'] ?? 'all')));

if (!in_array($period, ['today', '7_days', '30_days', 'all_time'], true)) {
    json_response(['success' => false, 'message' => 'Please select a valid ranking period.'], 422);
}

if (!in_array($mode, ['all', 'retail', 'wholesale'], true)) {
    json_response(['success' => false, 'message' => 'Please select a valid sale type.'], 422);
}

$where = [];
$params = [];

if ($period !== 'all_time') {
    $days = match ($period) {
        'today' => 0,
        '7_days' => 6,
        default => 29,
    };
    $startDate = (new DateTimeImmutable('today'))->modify('-' . $days . ' days')->format('Y-m-d');
    $where[] = 'DATE(s.sale_date) >= :start_date';
    $params['start_date'] = $startDate;
}

if ($mode !== 'all') {
    $where[] = 'si.sale_mode = :sale_mode';
    $params['sale_mode'] = $mode;
}

$whereSql = $where ? 'WHERE ' . implode(' AND ', $where) : '';

try {
    $statement = db()->prepare(
        'SELECT
            si.product_id,
            MAX(si.product_code) AS product_code,
            MAX(si.product_name) AS product_name,
            MAX(si.stock_unit) AS selling_unit,
            SUM(GREATEST(si.stock_quantity - COALESCE(return_totals.returned_stock_quantity, 0), 0)) AS net_quantity,
            SUM(GREATEST(si.net_subtotal - COALESCE(return_totals.returned_amount, 0), 0)) AS net_sales,
            SUM(
                GREATEST(si.net_subtotal - COALESCE(return_totals.returned_amount, 0), 0)
                - (GREATEST(si.quantity - COALESCE(return_totals.returned_quantity, 0), 0) * si.cost_per_unit_snapshot)
            ) AS gross_profit
         FROM sale_items si
         INNER JOIN sales s ON s.id = si.sale_id
         LEFT JOIN (
            SELECT
                sale_item_id,
                SUM(quantity) AS returned_quantity,
                SUM(stock_quantity) AS returned_stock_quantity,
                SUM(subtotal) AS returned_amount
            FROM return_items
            GROUP BY sale_item_id
         ) return_totals ON return_totals.sale_item_id = si.id
         ' . $whereSql . '
         GROUP BY si.product_id
         HAVING net_quantity > 0.005 OR net_sales > 0.005
         ORDER BY net_quantity DESC, net_sales DESC, product_name ASC
         LIMIT 10'
    );
    $statement->execute($params);

    $rankings = [];
    foreach ($statement->fetchAll() as $index => $row) {
        $rankings[] = [
            'rank' => $index + 1,
            'product_id' => (int) $row['product_id'],
            'product_code' => (string) ($row['product_code'] ?? ''),
            'product_name' => (string) ($row['product_name'] ?? ''),
            'selling_unit' => (string) ($row['selling_unit'] ?? ''),
            'net_quantity' => number_format((float) ($row['net_quantity'] ?? 0), 2, '.', ''),
            'net_sales' => number_format((float) ($row['net_sales'] ?? 0), 2, '.', ''),
            'gross_profit' => number_format((float) ($row['gross_profit'] ?? 0), 2, '.', ''),
        ];
    }

    json_response([
        'success' => true,
        'period' => $period,
        'mode' => $mode,
        'rankings' => $rankings,
    ]);
} catch (Throwable $exception) {
    server_error($exception, 'Failed to load product rankings.');
}

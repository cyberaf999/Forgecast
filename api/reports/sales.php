<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

require_method('GET');
require_auth('admin');

$startDate = trim((string) ($_GET['start_date'] ?? date('Y-m-d')));
$endDate = trim((string) ($_GET['end_date'] ?? $startDate));

$start = DateTime::createFromFormat('Y-m-d', $startDate);
$end = DateTime::createFromFormat('Y-m-d', $endDate);

if (!$start || $start->format('Y-m-d') !== $startDate || !$end || $end->format('Y-m-d') !== $endDate) {
    json_response([
        'success' => false,
        'message' => 'Please select a valid date range.',
    ], 422);
}

if ($start > $end) {
    json_response([
        'success' => false,
        'message' => 'Start date cannot be later than end date.',
    ], 422);
}

try {
    $summaryStatement = db()->prepare(
        'SELECT
            COALESCE(SUM(s.total_amount), 0) AS total_sales,
            COUNT(s.id) AS total_transactions,
            COALESCE(SUM(item_totals.items_sold), 0) AS items_sold,
            COALESCE(SUM(item_totals.total_cost), 0) AS total_cost,
            COALESCE(SUM(item_totals.gross_profit), 0) AS gross_profit
         FROM sales s
         LEFT JOIN (
            SELECT
                sale_id,
                SUM(quantity) AS items_sold,
                SUM(quantity * cost_per_unit_snapshot) AS total_cost,
                SUM(subtotal - (quantity * cost_per_unit_snapshot)) AS gross_profit
            FROM sale_items
            GROUP BY sale_id
         ) item_totals ON item_totals.sale_id = s.id
         WHERE DATE(s.sale_date) BETWEEN :start_date AND :end_date'
    );
    $summaryStatement->execute([
        'start_date' => $startDate,
        'end_date' => $endDate,
    ]);
    $summary = $summaryStatement->fetch() ?: [];

    $salesStatement = db()->prepare(
        'SELECT
            s.id,
            s.receipt_no,
            s.total_amount,
            s.cash_received,
            s.change_amount,
            s.sale_date,
            COALESCE(u.full_name, u.username, "Cashier") AS cashier_name,
            COUNT(si.id) AS total_items,
            COALESCE(SUM(si.quantity), 0) AS quantity_sold,
            COALESCE(SUM(si.quantity * si.cost_per_unit_snapshot), 0) AS total_cost,
            COALESCE(SUM(si.subtotal - (si.quantity * si.cost_per_unit_snapshot)), 0) AS gross_profit
         FROM sales s
         LEFT JOIN users u ON u.id = s.cashier_id
         LEFT JOIN sale_items si ON si.sale_id = s.id
         WHERE DATE(s.sale_date) BETWEEN :start_date AND :end_date
         GROUP BY s.id, s.receipt_no, s.total_amount, s.cash_received, s.change_amount, s.sale_date, cashier_name
         ORDER BY s.sale_date DESC, s.id DESC
         LIMIT 300'
    );
    $salesStatement->execute([
        'start_date' => $startDate,
        'end_date' => $endDate,
    ]);
    $sales = $salesStatement->fetchAll();

    $itemsStatement = db()->prepare(
        'SELECT product_code, product_name, quantity, selling_unit, selling_price, subtotal, cost_per_unit_snapshot
         FROM sale_items
         WHERE sale_id = :sale_id
         ORDER BY id ASC'
    );

    $rows = [];
    foreach ($sales as $sale) {
        $itemsStatement->execute(['sale_id' => (int) $sale['id']]);
        $items = array_map(static function (array $item): array {
            $quantity = (float) $item['quantity'];
            $cost = (float) $item['cost_per_unit_snapshot'];
            $subtotal = (float) $item['subtotal'];

            return [
                'product_code' => $item['product_code'],
                'product_name' => $item['product_name'],
                'quantity' => number_format($quantity, 2, '.', ''),
                'selling_unit' => $item['selling_unit'],
                'selling_price' => number_format((float) $item['selling_price'], 2, '.', ''),
                'subtotal' => number_format($subtotal, 2, '.', ''),
                'cost' => number_format($quantity * $cost, 2, '.', ''),
                'profit' => number_format($subtotal - ($quantity * $cost), 2, '.', ''),
            ];
        }, $itemsStatement->fetchAll());

        $rows[] = [
            'sale_id' => (int) $sale['id'],
            'receipt_no' => $sale['receipt_no'],
            'sold_at' => $sale['sale_date'],
            'cashier_name' => $sale['cashier_name'] ?: 'Cashier',
            'items' => $items,
            'total_items' => (int) $sale['total_items'],
            'quantity_sold' => number_format((float) $sale['quantity_sold'], 2, '.', ''),
            'total_amount' => number_format((float) $sale['total_amount'], 2, '.', ''),
            'cash_received' => number_format((float) $sale['cash_received'], 2, '.', ''),
            'change_amount' => number_format((float) $sale['change_amount'], 2, '.', ''),
            'total_cost' => number_format((float) $sale['total_cost'], 2, '.', ''),
            'gross_profit' => number_format((float) $sale['gross_profit'], 2, '.', ''),
        ];
    }

    json_response([
        'success' => true,
        'summary' => [
            'total_sales' => number_format((float) ($summary['total_sales'] ?? 0), 2, '.', ''),
            'total_transactions' => (int) ($summary['total_transactions'] ?? 0),
            'items_sold' => number_format((float) ($summary['items_sold'] ?? 0), 2, '.', ''),
            'total_cost' => number_format((float) ($summary['total_cost'] ?? 0), 2, '.', ''),
            'gross_profit' => number_format((float) ($summary['gross_profit'] ?? 0), 2, '.', ''),
        ],
        'sales' => $rows,
    ]);
} catch (Throwable $exception) {
    error_log('FORGECAST error: ' . $exception->getMessage());
    json_response([
        'success' => false,
        'message' => 'Failed to load sales report.',
    ], 500);
}

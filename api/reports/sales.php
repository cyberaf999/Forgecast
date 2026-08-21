<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

require_method('GET');
require_auth('admin');

$startDate = trim((string) ($_GET['start_date'] ?? date('Y-m-d')));
$endDate = trim((string) ($_GET['end_date'] ?? $startDate));
$page = max(1, (int) ($_GET['page'] ?? 1));
$limit = min(100, max(5, (int) ($_GET['limit'] ?? 10)));
$showAll = filter_var($_GET['all'] ?? false, FILTER_VALIDATE_BOOLEAN);
$mode = strtolower(trim((string) ($_GET['mode'] ?? 'all')));

if (!in_array($mode, ['all', 'retail', 'wholesale'], true)) {
    json_response([
        'success' => false,
        'message' => 'Please select a valid sale type.',
    ], 422);
}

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
    $saleModeClause = match ($mode) {
        'wholesale' => " AND EXISTS (SELECT 1 FROM sale_items mode_items WHERE mode_items.sale_id = s.id AND mode_items.sale_mode = 'wholesale')",
        'retail' => " AND NOT EXISTS (SELECT 1 FROM sale_items mode_items WHERE mode_items.sale_id = s.id AND mode_items.sale_mode = 'wholesale')",
        default => '',
    };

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
                SUM(stock_quantity) AS items_sold,
                SUM(quantity * cost_per_unit_snapshot) AS total_cost,
                SUM(net_subtotal - (quantity * cost_per_unit_snapshot)) AS gross_profit
            FROM sale_items
            GROUP BY sale_id
         ) item_totals ON item_totals.sale_id = s.id
         WHERE DATE(s.sale_date) BETWEEN :start_date AND :end_date' . $saleModeClause
    );
    $summaryStatement->execute([
        'start_date' => $startDate,
        'end_date' => $endDate,
    ]);
    $summary = $summaryStatement->fetch() ?: [];
    $totalRecords = (int) ($summary['total_transactions'] ?? 0);
    $totalPages = $showAll ? 1 : max(1, (int) ceil($totalRecords / $limit));
    $page = $showAll ? 1 : min($page, $totalPages);
    $offset = $showAll ? 0 : ($page - 1) * $limit;
    $limitSql = $showAll ? '' : ' LIMIT ' . $limit . ' OFFSET ' . $offset;

    $salesStatement = db()->prepare(
        'SELECT
            s.id,
            s.receipt_no,
            s.subtotal_amount,
            s.discount_type,
            s.discount_value,
            s.discount_amount,
            s.discount_reason,
            s.total_amount,
            s.cash_received,
            s.change_amount,
            s.sale_date,
            COALESCE(u.full_name, u.username, "Cashier") AS cashier_name,
            COUNT(si.id) AS total_items,
            COALESCE(SUM(si.stock_quantity), 0) AS quantity_sold,
            COALESCE(SUM(si.quantity * si.cost_per_unit_snapshot), 0) AS total_cost,
            COALESCE(SUM(si.net_subtotal - (si.quantity * si.cost_per_unit_snapshot)), 0) AS gross_profit
         FROM sales s
         LEFT JOIN users u ON u.id = s.cashier_id
         LEFT JOIN sale_items si ON si.sale_id = s.id
         WHERE DATE(s.sale_date) BETWEEN :start_date AND :end_date' . $saleModeClause . '
         GROUP BY s.id, s.receipt_no, s.subtotal_amount, s.discount_type, s.discount_value, s.discount_amount, s.discount_reason, s.total_amount, s.cash_received, s.change_amount, s.sale_date, cashier_name
         ORDER BY s.sale_date DESC, s.id DESC' . $limitSql
    );
    $salesStatement->execute([
        'start_date' => $startDate,
        'end_date' => $endDate,
    ]);
    $sales = $salesStatement->fetchAll();

    $itemsStatement = db()->prepare(
        'SELECT product_code, product_name, quantity, selling_unit, selling_price, subtotal, discount_amount, net_subtotal, cost_per_unit_snapshot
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
            $netSubtotal = (float) $item['net_subtotal'];

            return [
                'product_code' => $item['product_code'],
                'product_name' => $item['product_name'],
                'quantity' => number_format($quantity, 2, '.', ''),
                'selling_unit' => $item['selling_unit'],
                'selling_price' => number_format((float) $item['selling_price'], 2, '.', ''),
                'subtotal' => number_format($subtotal, 2, '.', ''),
                'discount_amount' => number_format((float) $item['discount_amount'], 2, '.', ''),
                'net_subtotal' => number_format($netSubtotal, 2, '.', ''),
                'cost' => number_format($quantity * $cost, 2, '.', ''),
                'profit' => number_format($netSubtotal - ($quantity * $cost), 2, '.', ''),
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
            'subtotal_amount' => number_format((float) $sale['subtotal_amount'], 2, '.', ''),
            'discount_type' => $sale['discount_type'],
            'discount_value' => number_format((float) $sale['discount_value'], 2, '.', ''),
            'discount_amount' => number_format((float) $sale['discount_amount'], 2, '.', ''),
            'discount_reason' => (string) ($sale['discount_reason'] ?? ''),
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
        'pagination' => ['page' => $page, 'limit' => $showAll ? $totalRecords : $limit, 'total_records' => $totalRecords, 'total_pages' => $totalPages],
    ]);
} catch (Throwable $exception) {
    error_log('FORGECAST error: ' . $exception->getMessage());
    json_response([
        'success' => false,
        'message' => 'Failed to load sales report.',
    ], 500);
}

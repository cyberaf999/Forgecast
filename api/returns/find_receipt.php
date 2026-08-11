<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

require_method('GET');
require_auth('cashier');

$receiptNo = trim((string) ($_GET['receipt_no'] ?? ''));

if ($receiptNo === '') {
    json_response([
        'success' => false,
        'message' => 'Enter a receipt number.',
    ], 422);
}

try {
    $saleStatement = db()->prepare(
        'SELECT s.id, s.receipt_no, s.total_amount, s.cash_received, s.change_amount, s.sale_date, COALESCE(u.full_name, u.username, "Cashier") AS cashier_name
         FROM sales s
         LEFT JOIN users u ON u.id = s.cashier_id
         WHERE s.receipt_no = :receipt_no
         LIMIT 1'
    );
    $saleStatement->execute(['receipt_no' => $receiptNo]);
    $sale = $saleStatement->fetch();

    if (!$sale) {
        json_response([
            'success' => false,
            'message' => 'Receipt not found.',
        ], 404);
    }

    $itemsStatement = db()->prepare(
        'SELECT
            si.id AS sale_item_id,
            si.product_id,
            si.product_code,
            si.product_name,
            si.quantity,
            si.selling_unit,
            si.selling_price,
            si.subtotal,
            COALESCE(SUM(ri.quantity), 0) AS returned_qty
         FROM sale_items si
         LEFT JOIN return_items ri ON ri.sale_item_id = si.id
         WHERE si.sale_id = :sale_id
         GROUP BY si.id, si.product_id, si.product_code, si.product_name, si.quantity, si.selling_unit, si.selling_price, si.subtotal
         ORDER BY si.id ASC'
    );
    $itemsStatement->execute(['sale_id' => (int) $sale['id']]);

    $items = array_map(static function (array $item): array {
        $soldQty = (float) $item['quantity'];
        $returnedQty = (float) $item['returned_qty'];

        return [
            'sale_item_id' => (int) $item['sale_item_id'],
            'item_id' => (int) $item['product_id'],
            'product_id' => (int) $item['product_id'],
            'product_code' => $item['product_code'],
            'product_name' => $item['product_name'],
            'quantity' => number_format($soldQty, 2, '.', ''),
            'returned_qty' => number_format($returnedQty, 2, '.', ''),
            'remaining_qty' => number_format(max(0, $soldQty - $returnedQty), 2, '.', ''),
            'selling_unit' => $item['selling_unit'],
            'selling_price' => number_format((float) $item['selling_price'], 2, '.', ''),
            'subtotal' => number_format((float) $item['subtotal'], 2, '.', ''),
        ];
    }, $itemsStatement->fetchAll());

    json_response([
        'success' => true,
        'sale' => [
            'sale_id' => (int) $sale['id'],
            'receipt_no' => $sale['receipt_no'],
            'sold_at' => $sale['sale_date'],
            'cashier_name' => $sale['cashier_name'] ?: 'Cashier',
            'total_amount' => number_format((float) $sale['total_amount'], 2, '.', ''),
            'cash_received' => number_format((float) $sale['cash_received'], 2, '.', ''),
            'change_amount' => number_format((float) $sale['change_amount'], 2, '.', ''),
            'items' => $items,
        ],
    ]);
} catch (Throwable $exception) {
    error_log('FORGECAST error: ' . $exception->getMessage());
    json_response([
        'success' => false,
        'message' => 'Failed to find receipt.',
    ], 500);
}

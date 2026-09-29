<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_method('GET');
require_auth('manager');
$id = (int) ($_GET['id'] ?? 0);
try {
    $header = db()->prepare(
        'SELECT pb.id, pb.receipt_no, pb.purchase_order_id, pb.purchase_date AS received_date,
                pb.invoice_no AS supplier_reference, pb.supplier, pb.notes, pb.total_items,
                pb.total_purchase_cost, pb.created_at, po.po_number,
                COALESCE(u.full_name, u.username, "System") AS received_by_name
         FROM purchase_batches pb
         INNER JOIN purchase_orders po ON po.id = pb.purchase_order_id
         LEFT JOIN users u ON u.id = pb.created_by
         WHERE pb.id = :id AND pb.purchase_order_id IS NOT NULL LIMIT 1'
    );
    $header->execute(['id' => $id]);
    $receipt = $header->fetch();
    if (!$receipt) json_response(['success' => false, 'message' => 'Stock receipt not found.'], 404);
    $lines = db()->prepare(
        'SELECT p.id, p.product_id, poi.product_code, poi.product_name, p.quantity_purchased AS received_quantity,
                p.purchase_unit, p.units_per_purchase, poi.selling_unit, p.stock_added, p.cost_per_purchase_unit,
                p.selling_price, p.previous_stock, p.new_stock, p.previous_avg_cost, p.new_avg_cost,
                p.total_purchase_cost, p.notes
         FROM purchases p
         INNER JOIN purchase_order_items poi ON poi.id = p.purchase_order_item_id
         WHERE p.batch_id = :id ORDER BY p.id ASC'
    );
    $lines->execute(['id' => $id]);
    $receipt['id'] = (int) $receipt['id'];
    $receipt['purchase_order_id'] = (int) $receipt['purchase_order_id'];
    $receipt['total_items'] = (int) $receipt['total_items'];
    $receipt['total_purchase_cost'] = number_format((float) $receipt['total_purchase_cost'], 2, '.', '');
    $receipt['supplier_reference'] = $receipt['supplier_reference'] ?: '';
    $receipt['notes'] = $receipt['notes'] ?: '';
    $receipt['items'] = array_map(static function (array $row): array {
        foreach (['received_quantity', 'units_per_purchase', 'stock_added', 'cost_per_purchase_unit', 'selling_price',
                  'previous_stock', 'new_stock', 'previous_avg_cost', 'new_avg_cost', 'total_purchase_cost'] as $key) {
            $row[$key] = number_format((float) $row[$key], 2, '.', '');
        }
        $row['id'] = (int) $row['id']; $row['product_id'] = (int) $row['product_id'];
        return $row;
    }, $lines->fetchAll());
    json_response(['success' => true, 'receipt' => $receipt]);
} catch (Throwable $exception) {
    server_error($exception, 'Unable to load stock receipt.');
}


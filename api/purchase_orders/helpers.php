<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

function po_decimal(mixed $value, string $label, float $maximum = 9999999999.99): float
{
    $raw = trim((string) $value);
    if (!preg_match('/^\d+(?:\.\d{1,2})?$/', $raw)) {
        json_response(['success' => false, 'message' => $label . ' must be a positive number with up to two decimal places.'], 422);
    }
    $number = round((float) $raw, 2);
    if ($number <= 0 || $number > $maximum) {
        json_response(['success' => false, 'message' => $label . ' must be greater than zero and within the supported limit.'], 422);
    }
    return $number;
}

function po_date(mixed $value, string $label, bool $required = true): ?string
{
    $raw = trim((string) $value);
    if ($raw === '' && !$required) return null;
    $date = DateTime::createFromFormat('Y-m-d', $raw);
    if (!$date || $date->format('Y-m-d') !== $raw) {
        json_response(['success' => false, 'message' => 'Please enter a valid ' . strtolower($label) . '.'], 422);
    }
    return $raw;
}

function po_number(int $id, string $date): string
{
    return 'PO-' . date('Ym', strtotime($date)) . '-' . str_pad((string) $id, 6, '0', STR_PAD_LEFT);
}

function stock_receipt_number(int $id, string $date): string
{
    return 'SR-' . date('Ym', strtotime($date)) . '-' . str_pad((string) $id, 6, '0', STR_PAD_LEFT);
}

function fetch_purchase_order(int $id, bool $lock = false): ?array
{
    $statement = db()->prepare(
        'SELECT po.*,
                COALESCE(c.full_name, c.username, "System") AS created_by_name,
                COALESCE(o.full_name, o.username, "") AS ordered_by_name,
                COALESCE(x.full_name, x.username, "") AS cancelled_by_name
         FROM purchase_orders po
         LEFT JOIN users c ON c.id = po.created_by
         LEFT JOIN users o ON o.id = po.ordered_by
         LEFT JOIN users x ON x.id = po.cancelled_by
         WHERE po.id = :id LIMIT 1' . ($lock ? ' FOR UPDATE' : '')
    );
    $statement->execute(['id' => $id]);
    $order = $statement->fetch();
    if (!$order) return null;

    $itemsStatement = db()->prepare(
        'SELECT poi.*,
                GREATEST(poi.ordered_quantity - poi.received_quantity, 0) AS remaining_quantity,
                p.stock AS current_stock,
                p.target_stock,
                p.price AS current_selling_price,
                p.cost_per_purchase_unit AS current_purchase_cost,
                p.is_active,
                p.is_archived,
                p.is_deleted
         FROM purchase_order_items poi
         LEFT JOIN products p ON p.id = poi.product_id
         WHERE poi.purchase_order_id = :id
         ORDER BY poi.id ASC' . ($lock ? ' FOR UPDATE' : '')
    );
    $itemsStatement->execute(['id' => $id]);
    $order['items'] = $itemsStatement->fetchAll();
    return purchase_order_payload($order);
}

function purchase_order_payload(array $order): array
{
    $items = array_map(static fn(array $item): array => [
        'id' => (int) $item['id'],
        'product_id' => (int) $item['product_id'],
        'product_code' => (string) $item['product_code'],
        'product_name' => (string) $item['product_name'],
        'purchase_unit' => (string) $item['purchase_unit'],
        'selling_unit' => (string) $item['selling_unit'],
        'units_per_purchase' => number_format((float) $item['units_per_purchase'], 2, '.', ''),
        'ordered_quantity' => number_format((float) $item['ordered_quantity'], 2, '.', ''),
        'received_quantity' => number_format((float) $item['received_quantity'], 2, '.', ''),
        'remaining_quantity' => number_format((float) ($item['remaining_quantity'] ?? ((float) $item['ordered_quantity'] - (float) $item['received_quantity'])), 2, '.', ''),
        'unit_cost' => number_format((float) $item['unit_cost'], 2, '.', ''),
        'line_total' => number_format((float) $item['line_total'], 2, '.', ''),
        'current_stock' => isset($item['current_stock']) ? number_format((float) $item['current_stock'], 2, '.', '') : null,
        'target_stock' => isset($item['target_stock']) ? number_format((float) $item['target_stock'], 2, '.', '') : null,
        'current_selling_price' => isset($item['current_selling_price']) ? number_format((float) $item['current_selling_price'], 2, '.', '') : null,
        'current_purchase_cost' => isset($item['current_purchase_cost']) ? number_format((float) $item['current_purchase_cost'], 2, '.', '') : null,
        'is_active' => isset($item['is_active']) ? (bool) $item['is_active'] : null,
        'is_archived' => isset($item['is_archived']) ? (bool) $item['is_archived'] : null,
        'is_deleted' => isset($item['is_deleted']) ? (bool) $item['is_deleted'] : null,
    ], $order['items'] ?? []);

    return [
        'id' => (int) $order['id'],
        'po_number' => (string) $order['po_number'],
        'supplier_id' => (int) $order['supplier_id'],
        'supplier_name' => (string) $order['supplier_name'],
        'order_date' => (string) $order['order_date'],
        'expected_date' => $order['expected_date'],
        'status' => (string) $order['status'],
        'notes' => (string) ($order['notes'] ?? ''),
        'cancellation_reason' => (string) ($order['cancellation_reason'] ?? ''),
        'total_items' => (int) $order['total_items'],
        'total_order_cost' => number_format((float) $order['total_order_cost'], 2, '.', ''),
        'created_by_name' => (string) ($order['created_by_name'] ?? 'System'),
        'ordered_by_name' => (string) ($order['ordered_by_name'] ?? ''),
        'cancelled_by_name' => (string) ($order['cancelled_by_name'] ?? ''),
        'ordered_at' => $order['ordered_at'] ?? null,
        'cancelled_at' => $order['cancelled_at'] ?? null,
        'created_at' => $order['created_at'] ?? null,
        'updated_at' => $order['updated_at'] ?? null,
        'items' => $items,
    ];
}


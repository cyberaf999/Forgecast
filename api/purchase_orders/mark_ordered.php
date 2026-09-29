<?php

declare(strict_types=1);

require_once __DIR__ . '/helpers.php';
require_once __DIR__ . '/../activity/helpers.php';
require_method('POST');
$user = require_auth('manager');
$id = (int) (request_data()['id'] ?? 0);

try {
    db()->beginTransaction();
    $statement = db()->prepare('SELECT id, po_number, supplier_name, status, total_items FROM purchase_orders WHERE id = :id LIMIT 1 FOR UPDATE');
    $statement->execute(['id' => $id]);
    $order = $statement->fetch();
    if (!$order) { db()->rollBack(); json_response(['success' => false, 'message' => 'Purchase order not found.'], 404); }
    if ($order['status'] !== 'DRAFT') { db()->rollBack(); json_response(['success' => false, 'message' => 'Only Draft purchase orders can be submitted.'], 409); }
    if ((int) $order['total_items'] < 1) { db()->rollBack(); json_response(['success' => false, 'message' => 'Purchase order has no items.'], 422); }
    db()->prepare('UPDATE purchase_orders SET status = "ORDERED", ordered_by = :user_id, ordered_at = NOW() WHERE id = :id')
        ->execute(['user_id' => (int) $user['id'], 'id' => $id]);
    log_activity($user, 'purchase_orders', 'UPDATE', 'Submitted purchase order', $order['po_number'] . ' · ' . $order['supplier_name']);
    db()->commit();
    json_response(['success' => true, 'message' => 'Purchase order submitted.', 'order' => fetch_purchase_order($id)]);
} catch (Throwable $exception) {
    if (db()->inTransaction()) db()->rollBack();
    server_error($exception, 'Unable to update purchase order.');
}

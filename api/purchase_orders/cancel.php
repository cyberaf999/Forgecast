<?php

declare(strict_types=1);

require_once __DIR__ . '/helpers.php';
require_once __DIR__ . '/../activity/helpers.php';
require_method('POST');
$user = require_auth('admin');
$data = request_data();
$id = (int) ($data['id'] ?? 0);
$reason = trim((string) ($data['reason'] ?? ''));
if ($reason === '' || mb_strlen($reason) > 255) json_response(['success' => false, 'message' => 'Cancellation reason is required and must not exceed 255 characters.'], 422);

try {
    db()->beginTransaction();
    $statement = db()->prepare('SELECT id, po_number, supplier_name, status FROM purchase_orders WHERE id = :id LIMIT 1 FOR UPDATE');
    $statement->execute(['id' => $id]);
    $order = $statement->fetch();
    if (!$order) { db()->rollBack(); json_response(['success' => false, 'message' => 'Purchase order not found.'], 404); }
    if ($order['status'] !== 'DRAFT') {
        db()->rollBack(); json_response(['success' => false, 'message' => 'Only Draft purchase orders can be cancelled.'], 409);
    }
    db()->prepare('UPDATE purchase_orders SET status = "CANCELLED", cancellation_reason = :reason, cancelled_by = :user_id, cancelled_at = NOW() WHERE id = :id')
        ->execute(['reason' => $reason, 'user_id' => (int) $user['id'], 'id' => $id]);
    log_activity($user, 'purchase_orders', 'UPDATE', 'Cancelled purchase order', $order['po_number'] . ': ' . $reason);
    db()->commit();
    json_response(['success' => true, 'message' => 'Purchase order cancelled.', 'order' => fetch_purchase_order($id)]);
} catch (Throwable $exception) {
    if (db()->inTransaction()) db()->rollBack();
    server_error($exception, 'Unable to cancel purchase order.');
}

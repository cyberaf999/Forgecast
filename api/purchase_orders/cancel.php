<?php

declare(strict_types=1);

require_once __DIR__ . '/helpers.php';
require_once __DIR__ . '/../activity/helpers.php';
require_method('POST');
$user = require_auth('manager');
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
    // Only a Submitted order is cancelled. A Draft was never sent to anyone, so
    // it is edited instead, and once part of an order has arrived, cancelling
    // would deny a delivery that is already on the shelf.
    if ($order['status'] !== 'ORDERED') {
        db()->rollBack();
        $message = [
            'DRAFT' => 'A draft has not been sent to the supplier yet, so there is nothing to cancel. Edit it instead.',
            'CANCELLED' => 'This purchase order is already cancelled.',
            'RECEIVED' => 'A fully received purchase order can no longer be cancelled.',
        ][$order['status']] ?? 'Stock from this purchase order has already been received, so it can no longer be cancelled.';
        json_response(['success' => false, 'message' => $message], 409);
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

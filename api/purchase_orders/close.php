<?php

declare(strict_types=1);

require_once __DIR__ . '/helpers.php';
require_once __DIR__ . '/../activity/helpers.php';
require_method('POST');
$user = require_auth('manager');

/**
 * Ends an order that will never be completed.
 *
 * Two were ordered, one arrived, the rest is not coming. Receiving is not the answer
 * because nothing more will be delivered, and cancelling is not either: half of it is
 * already on the shelf and paid for, and cancelling would deny a delivery that
 * happened. Without a third option the order sits at Partially Received for good,
 * which is what a person meets when they try to tidy their procurement list.
 *
 * Closing it says what took place. The short quantity stays on the line, because
 * that is the record of what was ordered against what came; the reason says why it
 * stopped there.
 */
$data = request_data();
$id = (int) ($data['id'] ?? 0);
$reason = trim((string) ($data['reason'] ?? ''));
if ($reason === '' || mb_strlen($reason) > 255) {
    json_response(['success' => false,
        'message' => 'A reason is required, and must not exceed 255 characters.'], 422);
}

try {
    db()->beginTransaction();
    $statement = db()->prepare(
        'SELECT id, po_number, supplier_name, status FROM purchase_orders WHERE id = :id LIMIT 1 FOR UPDATE'
    );
    $statement->execute(['id' => $id]);
    $order = $statement->fetch();
    if (!$order) {
        db()->rollBack();
        json_response(['success' => false, 'message' => 'Purchase order not found.'], 404);
    }

    // Only an order that is part way there. One with nothing received is cancelled;
    // one with everything received is already finished.
    if ($order['status'] !== 'PARTIALLY_RECEIVED') {
        db()->rollBack();
        $message = [
            'DRAFT' => 'A draft was never sent to the supplier. Edit or delete it instead.',
            'ORDERED' => 'Nothing has been received against this order, so cancel it rather than closing it.',
            'RECEIVED' => 'Everything on this order arrived, so it is already complete.',
            'CLOSED' => 'This purchase order is already closed.',
            'CANCELLED' => 'This purchase order was cancelled.',
        ][$order['status']] ?? 'Only a partially received purchase order can be closed.';
        json_response(['success' => false, 'message' => $message], 409);
    }

    // What the supplier still owed, for the log and for the person confirming.
    $shortStatement = db()->prepare(
        'SELECT COALESCE(SUM(ordered_quantity - received_quantity), 0) AS short_quantity,
                COUNT(*) AS short_lines
           FROM purchase_order_items
          WHERE purchase_order_id = :id AND received_quantity < ordered_quantity'
    );
    $shortStatement->execute(['id' => $id]);
    $short = $shortStatement->fetch() ?: ['short_quantity' => 0, 'short_lines' => 0];

    db()->prepare(
        'UPDATE purchase_orders
            SET status = "CLOSED", closed_reason = :reason, closed_by = :user_id, closed_at = NOW()
          WHERE id = :id'
    )->execute(['reason' => $reason, 'user_id' => (int) $user['id'], 'id' => $id]);

    log_activity($user, 'purchase_orders', 'UPDATE', 'Closed a short-delivered purchase order', sprintf(
        '%s: %s short on %d line(s). %s',
        $order['po_number'],
        rtrim(rtrim(number_format((float) $short['short_quantity'], 2, '.', ''), '0'), '.'),
        (int) $short['short_lines'],
        $reason
    ));

    db()->commit();
    json_response([
        'success' => true,
        'message' => 'Purchase order closed. The outstanding quantity stays on record as never delivered.',
        'order' => fetch_purchase_order($id),
    ]);
} catch (Throwable $exception) {
    if (db()->inTransaction()) {
        db()->rollBack();
    }
    server_error($exception, 'Unable to close purchase order.');
}

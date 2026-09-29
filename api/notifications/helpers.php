<?php

declare(strict_types=1);

function notification_attempt(callable $callback): void
{
    try {
        $callback();
    } catch (Throwable $exception) {
        forgecast_log('notification error', $exception);
    }
}

function notification_manager_ids(): array
{
    $statement = db()->query(
        "SELECT id
         FROM users
         WHERE role = 'manager'
           AND is_active = 1
           AND is_archived = 0"
    );

    return array_map('intval', array_column($statement->fetchAll(), 'id'));
}

function notification_inventory_recipient_ids(): array
{
    $statement = db()->query(
        "SELECT id
         FROM users
         WHERE role IN ('manager', 'cashier')
           AND is_active = 1
           AND is_archived = 0"
    );

    return array_map('intval', array_column($statement->fetchAll(), 'id'));
}

function create_notification_for_user(int $recipientUserId, array $notification): void
{
    if ($recipientUserId <= 0) {
        return;
    }

    $statement = db()->prepare(
        'INSERT IGNORE INTO notifications (
            recipient_user_id, type, severity, title, message,
            entity_type, entity_id, destination, event_key
         ) VALUES (
            :recipient_user_id, :type, :severity, :title, :message,
            :entity_type, :entity_id, :destination, :event_key
         )'
    );
    $statement->execute([
        'recipient_user_id' => $recipientUserId,
        'type' => substr((string) ($notification['type'] ?? 'system'), 0, 40),
        'severity' => substr((string) ($notification['severity'] ?? 'info'), 0, 20),
        'title' => substr((string) ($notification['title'] ?? 'Notification'), 0, 120),
        'message' => substr((string) ($notification['message'] ?? ''), 0, 255),
        'entity_type' => isset($notification['entity_type']) ? substr((string) $notification['entity_type'], 0, 40) : null,
        'entity_id' => isset($notification['entity_id']) ? (int) $notification['entity_id'] : null,
        'destination' => substr((string) ($notification['destination'] ?? 'dashboard'), 0, 40),
        'event_key' => isset($notification['event_key']) && $notification['event_key'] !== ''
            ? substr((string) $notification['event_key'], 0, 190)
            : null,
    ]);
}

function broadcast_manager_notification(array $notification): void
{
    foreach (notification_manager_ids() as $managerId) {
        create_notification_for_user($managerId, $notification);
    }
}

function broadcast_inventory_notification(array $notification): void
{
    foreach (notification_inventory_recipient_ids() as $userId) {
        create_notification_for_user($userId, $notification);
    }
}

function notification_stock_status(float $stock, float $targetStock): string
{
    if ($stock <= 0) {
        return 'out-of-stock';
    }

    if ($targetStock > 0 && (($stock / $targetStock) * 100) <= 30) {
        return 'low-stock';
    }

    return 'normal';
}

function notify_stock_transition(array $product, float $stockBefore, float $stockAfter, int $saleId): void
{
    $targetStock = (float) ($product['target_stock'] ?? 0);
    $previousStatus = notification_stock_status($stockBefore, $targetStock);
    $currentStatus = notification_stock_status($stockAfter, $targetStock);

    if ($currentStatus === 'normal' || $currentStatus === $previousStatus) {
        return;
    }

    $productId = (int) ($product['id'] ?? 0);
    $productName = (string) ($product['name'] ?? 'Product');
    $unit = trim((string) ($product['selling_unit'] ?? '')) ?: 'unit';
    $stockText = rtrim(rtrim(number_format(max(0, $stockAfter), 2, '.', ','), '0'), '.');
    $isOut = $currentStatus === 'out-of-stock';

    broadcast_inventory_notification([
        'type' => $currentStatus,
        'severity' => $isOut ? 'critical' : 'warning',
        'title' => $isOut ? 'Out of stock' : 'Low stock',
        'message' => $isOut
            ? "{$productName} is now out of stock."
            : "{$productName} has {$stockText} {$unit} remaining.",
        'entity_type' => 'product',
        'entity_id' => $productId,
        'destination' => 'stock',
        'event_key' => "stock:sale:{$saleId}:product:{$productId}:{$currentStatus}",
    ]);
}

/**
 * A delivery carries the new cost but keeps the old retail price, so a supplier
 * increase can quietly put a product below cost. Receiving is never refused -
 * the goods have already arrived - so the product is reported instead, and the
 * Products page keeps showing it until the price is raised.
 */
function notify_product_below_cost(array $product, string $receiptNo): void
{
    $productId = (int) ($product['id'] ?? 0);
    $name = (string) ($product['name'] ?? 'Product');
    $unit = trim((string) ($product['unit'] ?? '')) ?: 'unit';
    $cost = number_format((float) ($product['cost'] ?? 0), 2, '.', ',');
    $price = number_format((float) ($product['price'] ?? 0), 2, '.', ',');

    broadcast_inventory_notification([
        'type' => 'below-cost',
        'severity' => 'warning',
        'title' => 'Priced below cost',
        'message' => "{$name} now costs ₱{$cost} per {$unit} but sells for ₱{$price}. Raise its retail price.",
        'entity_type' => 'product',
        'entity_id' => $productId,
        'destination' => 'products',
        'event_key' => "below-cost:{$receiptNo}:product:{$productId}",
    ]);
}

/**
 * Raise a notification for every purchase order that has reached its expected
 * date without being fully received, so the delivery gets recorded through
 * Stock Receiving.
 *
 * There is no scheduler here, so this is swept on the notification poll. The
 * event key carries the expected date, which makes the insert idempotent: an
 * order raises this once, and moving its expected date raises it again on the
 * new date. Comparing with <= rather than = means an order whose date passed
 * while nobody was signed in is still caught, and reported as overdue.
 */
function notify_due_purchase_orders(): void
{
    $statement = db()->query(
        "SELECT id, po_number, supplier_name, expected_date,
                DATEDIFF(CURDATE(), expected_date) AS days_late
         FROM purchase_orders
         WHERE status IN ('ORDERED', 'PARTIALLY_RECEIVED')
           AND expected_date IS NOT NULL
           AND expected_date <= CURDATE()"
    );

    foreach ($statement->fetchAll() as $order) {
        $daysLate = (int) $order['days_late'];
        $poNumber = (string) $order['po_number'];
        $supplier = (string) $order['supplier_name'];

        if ($daysLate <= 0) {
            $title = 'Delivery expected today';
            $message = "{$poNumber} from {$supplier} is expected today. Open Stock Receiving and record what arrived.";
            $severity = 'warning';
        } else {
            $dayWord = $daysLate === 1 ? 'day' : 'days';
            $title = 'Delivery overdue';
            $message = "{$poNumber} from {$supplier} was expected {$daysLate} {$dayWord} ago and is not fully received yet.";
            $severity = 'critical';
        }

        broadcast_manager_notification([
            'type' => 'purchase-order-due',
            'severity' => $severity,
            'title' => $title,
            'message' => $message,
            'entity_type' => 'purchase_order',
            'entity_id' => (int) $order['id'],
            'destination' => 'stock-receiving',
            'event_key' => "po:due:{$order['id']}:{$order['expected_date']}",
        ]);
    }
}

function notify_failed_login_attempt(string $username, string $reason, string $ipAddress): void
{
    $sourceFingerprint = hash('sha256', trim($ipAddress) !== '' ? trim($ipAddress) : 'unknown');

    foreach (notification_manager_ids() as $managerId) {
        $existingStatement = db()->prepare(
            "SELECT id, occurrence_count
             FROM notifications
             WHERE recipient_user_id = :recipient_user_id
               AND type = 'failed-login'
               AND source_fingerprint = :source_fingerprint
               AND COALESCE(last_occurred_at, created_at) >= DATE_SUB(NOW(), INTERVAL 10 MINUTE)
             ORDER BY COALESCE(last_occurred_at, created_at) DESC, id DESC
             LIMIT 1"
        );
        $existingStatement->execute([
            'recipient_user_id' => $managerId,
            'source_fingerprint' => $sourceFingerprint,
        ]);
        $existing = $existingStatement->fetch();

        if ($existing) {
            $nextCount = (int) $existing['occurrence_count'] + 1;
            $update = db()->prepare(
                "UPDATE notifications
                 SET occurrence_count = :occurrence_count,
                     title = 'Multiple failed sign-in attempts',
                     message = :message,
                     is_read = 0,
                     read_at = NULL,
                     last_occurred_at = NOW()
                 WHERE id = :id"
            );
            $update->execute([
                'occurrence_count' => $nextCount,
                'message' => "{$nextCount} failed sign-in attempts were detected from the same source within the past 10 minutes.",
                'id' => (int) $existing['id'],
            ]);
            continue;
        }

        $insert = db()->prepare(
            "INSERT INTO notifications (
                recipient_user_id, type, severity, title, message, entity_type,
                destination, occurrence_count, last_occurred_at, source_fingerprint
             ) VALUES (
                :recipient_user_id, 'failed-login', 'critical', 'Failed sign-in attempt',
                'A failed sign-in attempt was detected.', 'security', 'activity-log', 1, NOW(), :source_fingerprint
             )"
        );
        $insert->execute([
            'recipient_user_id' => $managerId,
            'source_fingerprint' => $sourceFingerprint,
        ]);
    }
}

function notify_account_change(array $user, string $title, string $message): void
{
    $role = strtolower((string) ($user['role'] ?? ''));
    if (!in_array($role, ['manager', 'cashier'], true)) {
        return;
    }

    create_notification_for_user((int) ($user['id'] ?? 0), [
        'type' => 'account-security',
        'severity' => 'info',
        'title' => $title,
        'message' => $message,
        'entity_type' => 'user',
        'entity_id' => (int) ($user['id'] ?? 0),
        'destination' => 'sign-in-security',
    ]);
}

function notify_manager_account_change(array $user, string $title, string $message): void
{
    notify_account_change($user, $title, $message);
}

<?php

declare(strict_types=1);

function notification_attempt(callable $callback): void
{
    try {
        $callback();
    } catch (Throwable $exception) {
        error_log('FORGECAST notification error: ' . $exception->getMessage());
    }
}

function notification_admin_ids(): array
{
    $statement = db()->query(
        "SELECT id
         FROM users
         WHERE role IN ('admin', 'super_admin')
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
         WHERE role IN ('admin', 'super_admin', 'cashier')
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

function broadcast_admin_notification(array $notification): void
{
    foreach (notification_admin_ids() as $adminId) {
        create_notification_for_user($adminId, $notification);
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
        'title' => $isOut ? 'Product out of stock' : 'Low stock warning',
        'message' => $isOut
            ? "{$productName} is now out of stock."
            : "{$productName} has {$stockText} {$unit} remaining.",
        'entity_type' => 'product',
        'entity_id' => $productId,
        'destination' => 'stock',
        'event_key' => "stock:sale:{$saleId}:product:{$productId}:{$currentStatus}",
    ]);
}

function notify_failed_login_attempt(string $username, string $reason, string $ipAddress): void
{
    $sourceFingerprint = hash('sha256', trim($ipAddress) !== '' ? trim($ipAddress) : 'unknown');

    foreach (notification_admin_ids() as $adminId) {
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
            'recipient_user_id' => $adminId,
            'source_fingerprint' => $sourceFingerprint,
        ]);
        $existing = $existingStatement->fetch();

        if ($existing) {
            $nextCount = (int) $existing['occurrence_count'] + 1;
            $update = db()->prepare(
                "UPDATE notifications
                 SET occurrence_count = :occurrence_count,
                     title = 'Failed login attempts',
                     message = :message,
                     is_read = 0,
                     read_at = NULL,
                     last_occurred_at = NOW()
                 WHERE id = :id"
            );
            $update->execute([
                'occurrence_count' => $nextCount,
                'message' => "{$nextCount} failed login attempts detected in the last 10 minutes.",
                'id' => (int) $existing['id'],
            ]);
            continue;
        }

        $insert = db()->prepare(
            "INSERT INTO notifications (
                recipient_user_id, type, severity, title, message, entity_type,
                destination, occurrence_count, last_occurred_at, source_fingerprint
             ) VALUES (
                :recipient_user_id, 'failed-login', 'critical', 'Failed login attempt',
                'A failed login attempt was detected.', 'security', 'activity-log', 1, NOW(), :source_fingerprint
             )"
        );
        $insert->execute([
            'recipient_user_id' => $adminId,
            'source_fingerprint' => $sourceFingerprint,
        ]);
    }
}

function notify_account_change(array $user, string $title, string $message): void
{
    $role = strtolower((string) ($user['role'] ?? ''));
    if (!in_array($role, ['admin', 'super_admin', 'cashier'], true)) {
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

function notify_admin_account_change(array $user, string $title, string $message): void
{
    notify_account_change($user, $title, $message);
}

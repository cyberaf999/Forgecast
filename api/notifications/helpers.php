<?php

declare(strict_types=1);

function ensure_notifications_table(): void
{
    db()->exec(
        "CREATE TABLE IF NOT EXISTS notifications (
            id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT,
            recipient_user_id INT UNSIGNED NOT NULL,
            type VARCHAR(40) NOT NULL,
            severity VARCHAR(20) NOT NULL DEFAULT 'info',
            title VARCHAR(120) NOT NULL,
            message VARCHAR(255) NOT NULL,
            entity_type VARCHAR(40) NULL,
            entity_id INT UNSIGNED NULL,
            destination VARCHAR(40) NOT NULL,
            event_key VARCHAR(190) NULL,
            occurrence_count INT UNSIGNED NOT NULL DEFAULT 1,
            last_occurred_at DATETIME NULL,
            source_fingerprint VARCHAR(64) NULL,
            is_read TINYINT(1) NOT NULL DEFAULT 0,
            read_at DATETIME NULL,
            created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
            PRIMARY KEY (id),
            UNIQUE KEY notifications_recipient_event_unique (recipient_user_id, event_key),
            KEY notifications_recipient_read_index (recipient_user_id, is_read),
            KEY notifications_recipient_created_index (recipient_user_id, created_at),
            KEY notifications_grouping_index (recipient_user_id, type, source_fingerprint, last_occurred_at),
            CONSTRAINT fk_notifications_recipient FOREIGN KEY (recipient_user_id) REFERENCES users(id) ON DELETE CASCADE
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci"
    );

    ensure_notification_column('occurrence_count', 'ALTER TABLE notifications ADD COLUMN occurrence_count INT UNSIGNED NOT NULL DEFAULT 1 AFTER event_key');
    ensure_notification_column('last_occurred_at', 'ALTER TABLE notifications ADD COLUMN last_occurred_at DATETIME NULL AFTER occurrence_count');
    ensure_notification_column('source_fingerprint', 'ALTER TABLE notifications ADD COLUMN source_fingerprint VARCHAR(64) NULL AFTER last_occurred_at');
    ensure_notification_index('notifications_grouping_index', 'ALTER TABLE notifications ADD INDEX notifications_grouping_index (recipient_user_id, type, source_fingerprint, last_occurred_at)');
}

function ensure_notification_column(string $columnName, string $alterSql): void
{
    $statement = db()->prepare('SHOW COLUMNS FROM notifications LIKE :column_name');
    $statement->execute(['column_name' => $columnName]);
    if (!$statement->fetch()) {
        db()->exec($alterSql);
    }
}

function ensure_notification_index(string $indexName, string $alterSql): void
{
    $statement = db()->prepare('SHOW INDEX FROM notifications WHERE Key_name = :index_name');
    $statement->execute(['index_name' => $indexName]);
    if (!$statement->fetch()) {
        db()->exec($alterSql);
    }
}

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

    ensure_notifications_table();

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
    ensure_notifications_table();

    foreach (notification_admin_ids() as $adminId) {
        create_notification_for_user($adminId, $notification);
    }
}

function broadcast_inventory_notification(array $notification): void
{
    ensure_notifications_table();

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
    ensure_notifications_table();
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

function seed_current_stock_notifications(int $recipientUserId): void
{
    $existingStatement = db()->prepare(
        'SELECT id
         FROM notifications
         WHERE recipient_user_id = :recipient_user_id
           AND entity_type = :entity_type
           AND entity_id = :entity_id
           AND type = :type
         LIMIT 1'
    );
    $statement = db()->query(
        'SELECT id, name, stock, target_stock, selling_unit
         FROM products
         WHERE is_archived = 0
           AND is_deleted = 0
           AND (stock <= 0 OR (target_stock > 0 AND (stock / target_stock) * 100 <= 30))'
    );

    foreach ($statement->fetchAll() as $product) {
        $stock = (float) $product['stock'];
        $status = notification_stock_status($stock, (float) $product['target_stock']);
        $existingStatement->execute([
            'recipient_user_id' => $recipientUserId,
            'entity_type' => 'product',
            'entity_id' => (int) $product['id'],
            'type' => $status,
        ]);
        if ($existingStatement->fetch()) {
            continue;
        }

        $isOut = $status === 'out-of-stock';
        $stockText = rtrim(rtrim(number_format(max(0, $stock), 2, '.', ','), '0'), '.');
        $unit = trim((string) ($product['selling_unit'] ?? '')) ?: 'unit';

        create_notification_for_user($recipientUserId, [
            'type' => $status,
            'severity' => $isOut ? 'critical' : 'warning',
            'title' => $isOut ? 'Product out of stock' : 'Low stock warning',
            'message' => $isOut
                ? "{$product['name']} is currently out of stock."
                : "{$product['name']} has {$stockText} {$unit} remaining.",
            'entity_type' => 'product',
            'entity_id' => (int) $product['id'],
            'destination' => 'stock',
            'event_key' => "stock:initial:{$product['id']}:{$status}",
        ]);
    }
}

function cleanup_duplicate_seeded_stock_notifications(int $recipientUserId): void
{
    $statement = db()->prepare(
        "DELETE seeded
         FROM notifications AS seeded
         INNER JOIN notifications AS event_notification
            ON event_notification.recipient_user_id = seeded.recipient_user_id
           AND event_notification.entity_type = seeded.entity_type
           AND event_notification.entity_id = seeded.entity_id
           AND event_notification.type = seeded.type
           AND event_notification.id <> seeded.id
           AND (event_notification.event_key IS NULL OR event_notification.event_key NOT LIKE 'stock:initial:%')
         WHERE seeded.recipient_user_id = :recipient_user_id
           AND seeded.event_key LIKE 'stock:initial:%'"
    );
    $statement->execute(['recipient_user_id' => $recipientUserId]);
}

function consolidate_legacy_failed_login_notifications(int $recipientUserId): void
{
    $statement = db()->prepare(
        "SELECT id, message, occurrence_count, is_read, created_at
         FROM notifications
         WHERE recipient_user_id = :recipient_user_id
           AND type = 'failed-login'
           AND source_fingerprint IS NULL
         ORDER BY created_at ASC, id ASC"
    );
    $statement->execute(['recipient_user_id' => $recipientUserId]);
    $groups = [];
    $activeGroupKeys = [];
    $lastTimestamps = [];

    foreach ($statement->fetchAll() as $row) {
        $source = 'legacy-source';
        if (preg_match('/ from (.*): /', (string) $row['message'], $matches)) {
            $source = trim((string) $matches[1]);
        }
        $fingerprint = hash('sha256', $source !== '' ? $source : 'legacy-source');
        $timestamp = strtotime((string) $row['created_at']) ?: 0;
        if (!isset($activeGroupKeys[$fingerprint]) || $timestamp - ($lastTimestamps[$fingerprint] ?? 0) > 600) {
            $activeGroupKeys[$fingerprint] = $fingerprint . ':' . (int) $row['id'];
        }
        $groupKey = $activeGroupKeys[$fingerprint];
        if (!isset($groups[$groupKey])) {
            $groups[$groupKey] = ['fingerprint' => $fingerprint, 'rows' => []];
        }
        $groups[$groupKey]['rows'][] = $row;
        $lastTimestamps[$fingerprint] = $timestamp;
    }

    foreach ($groups as $group) {
        $fingerprint = $group['fingerprint'];
        $rows = $group['rows'];
        $latestLegacyTime = (string) end($rows)['created_at'];
        $total = array_sum(array_map(static fn(array $row): int => max(1, (int) $row['occurrence_count']), $rows));
        $hasUnread = count(array_filter($rows, static fn(array $row): bool => !(bool) $row['is_read'])) > 0;
        $groupedStatement = db()->prepare(
            "SELECT id, occurrence_count, is_read, COALESCE(last_occurred_at, created_at) AS occurred_at
             FROM notifications
             WHERE recipient_user_id = :recipient_user_id
               AND type = 'failed-login'
               AND source_fingerprint = :source_fingerprint
               AND ABS(TIMESTAMPDIFF(SECOND, COALESCE(last_occurred_at, created_at), :legacy_time)) <= 600
             ORDER BY COALESCE(last_occurred_at, created_at) DESC, id DESC
             LIMIT 1"
        );
        $groupedStatement->execute([
            'recipient_user_id' => $recipientUserId,
            'source_fingerprint' => $fingerprint,
            'legacy_time' => $latestLegacyTime,
        ]);
        $grouped = $groupedStatement->fetch();

        if ($grouped) {
            $keeperId = (int) $grouped['id'];
            $total += max(1, (int) $grouped['occurrence_count']);
            $hasUnread = $hasUnread || !(bool) $grouped['is_read'];
            $lastOccurredAt = max($latestLegacyTime, (string) $grouped['occurred_at']);
            $duplicateIds = array_map('intval', array_column($rows, 'id'));
        } else {
            $keeperId = (int) end($rows)['id'];
            $lastOccurredAt = $latestLegacyTime;
            $duplicateIds = array_values(array_filter(
                array_map('intval', array_column($rows, 'id')),
                static fn(int $id): bool => $id !== $keeperId
            ));
        }

        $message = $total > 1
            ? "{$total} failed login attempts detected in the last 10 minutes."
            : 'A failed login attempt was detected.';

        $update = db()->prepare(
            "UPDATE notifications
             SET source_fingerprint = :source_fingerprint,
                 occurrence_count = :occurrence_count,
                 title = :title,
                 message = :message,
                 is_read = :is_read,
                 read_at = IF(:is_read_condition = 1, COALESCE(read_at, NOW()), NULL),
                 last_occurred_at = :last_occurred_at
             WHERE id = :id"
        );
        $update->execute([
            'source_fingerprint' => $fingerprint,
            'occurrence_count' => $total,
            'title' => $total > 1 ? 'Failed login attempts' : 'Failed login attempt',
            'message' => $message,
            'is_read' => $hasUnread ? 0 : 1,
            'is_read_condition' => $hasUnread ? 0 : 1,
            'last_occurred_at' => $lastOccurredAt,
            'id' => $keeperId,
        ]);

        if ($duplicateIds) {
            db()->exec('DELETE FROM notifications WHERE id IN (' . implode(',', $duplicateIds) . ')');
        }
    }
}

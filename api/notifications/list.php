<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/helpers.php';

require_method('GET');
$user = require_auth();
$recipientUserId = (int) $user['id'];
$limit = min(20, max(1, (int) ($_GET['limit'] ?? 20)));

ensure_notifications_table();
notification_attempt(static function () use ($recipientUserId): void {
    consolidate_legacy_failed_login_notifications($recipientUserId);
    cleanup_duplicate_seeded_stock_notifications($recipientUserId);
    seed_current_stock_notifications($recipientUserId);
});

$countStatement = db()->prepare(
    'SELECT COUNT(*) AS unread_count
     FROM notifications
     WHERE recipient_user_id = :recipient_user_id
       AND is_read = 0'
);
$countStatement->execute(['recipient_user_id' => $recipientUserId]);
$unreadCount = (int) ($countStatement->fetch()['unread_count'] ?? 0);

$statement = db()->prepare(
    'SELECT id, type, severity, title, message, entity_type, entity_id,
            destination, occurrence_count, is_read, read_at,
            COALESCE(last_occurred_at, created_at) AS created_at
     FROM notifications
     WHERE recipient_user_id = :recipient_user_id
     ORDER BY created_at DESC, id DESC
     LIMIT ' . $limit
);
$statement->execute(['recipient_user_id' => $recipientUserId]);

json_response([
    'success' => true,
    'notifications' => array_map(static function (array $row): array {
        $row['id'] = (int) $row['id'];
        $row['entity_id'] = $row['entity_id'] !== null ? (int) $row['entity_id'] : null;
        $row['occurrence_count'] = (int) $row['occurrence_count'];
        $row['is_read'] = (bool) $row['is_read'];
        return $row;
    }, $statement->fetchAll()),
    'unread_count' => $unreadCount,
]);

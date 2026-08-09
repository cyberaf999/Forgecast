<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/helpers.php';

require_method('POST');
$user = require_auth();
$data = request_data();
$notificationId = (int) ($data['id'] ?? 0);

if ($notificationId <= 0) {
    json_response(['success' => false, 'message' => 'Invalid notification.'], 422);
}

ensure_notifications_table();
$statement = db()->prepare(
    'UPDATE notifications
     SET is_read = 1,
         read_at = COALESCE(read_at, NOW())
     WHERE id = :id
       AND recipient_user_id = :recipient_user_id'
);
$statement->execute([
    'id' => $notificationId,
    'recipient_user_id' => (int) $user['id'],
]);

if ($statement->rowCount() === 0) {
    $check = db()->prepare('SELECT id FROM notifications WHERE id = :id AND recipient_user_id = :recipient_user_id');
    $check->execute(['id' => $notificationId, 'recipient_user_id' => (int) $user['id']]);
    if (!$check->fetch()) {
        json_response(['success' => false, 'message' => 'Notification not found.'], 404);
    }
}

json_response(['success' => true]);

<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/helpers.php';

require_method('POST');
$user = require_auth();

ensure_notifications_table();
$statement = db()->prepare(
    'UPDATE notifications
     SET is_read = 1,
         read_at = COALESCE(read_at, NOW())
     WHERE recipient_user_id = :recipient_user_id
       AND is_read = 0'
);
$statement->execute(['recipient_user_id' => (int) $user['id']]);

json_response([
    'success' => true,
    'updated' => $statement->rowCount(),
]);

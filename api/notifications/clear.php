<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

require_method('POST');
$user = require_auth();

$statement = db()->prepare(
    'DELETE FROM notifications
     WHERE recipient_user_id = :recipient_user_id'
);
$statement->execute(['recipient_user_id' => (int) $user['id']]);

json_response([
    'success' => true,
    'deleted' => $statement->rowCount(),
]);

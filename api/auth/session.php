<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

$user = current_user();
if ($user !== null) {
    $user = require_auth();
}

json_response([
    'success' => true,
    'authenticated' => $user !== null,
    'user' => $user,
    'csrf_token' => csrf_token(),
]);

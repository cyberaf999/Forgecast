<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/helpers.php';

require_method('GET');
require_auth();

try {
    $row = store_settings_row();
    json_response([
        'success' => true,
        'initialized' => (bool) $row['is_initialized'],
        'settings' => store_settings_payload($row),
    ]);
} catch (Throwable $exception) {
    server_error($exception, 'Unable to load store settings.');
}

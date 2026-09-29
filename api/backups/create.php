<?php

declare(strict_types=1);

require_once __DIR__ . '/helpers.php';

require_method('POST');
$user = require_auth('manager');
$backup = create_forgecast_backup($user);
log_activity($user, 'Backup', 'CREATE', 'Created system backup', $backup['filename']);

json_response(['success' => true, 'message' => 'Backup created successfully.', 'backup' => $backup]);

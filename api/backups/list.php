<?php

declare(strict_types=1);

require_once __DIR__ . '/helpers.php';

require_method('GET');
require_auth('manager');

json_response(['success' => true, 'backups' => list_forgecast_backups()]);

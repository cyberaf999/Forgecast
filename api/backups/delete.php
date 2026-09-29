<?php

declare(strict_types=1);

require_once __DIR__ . '/helpers.php';

require_method('POST');
$user = require_auth('manager');
$data = request_data();
try {
    $filename = backup_safe_filename((string) ($data['filename'] ?? ''));
} catch (InvalidArgumentException $exception) {
    json_response(['success' => false, 'message' => $exception->getMessage()], 422);
}
$path = backup_storage_directory() . '/' . $filename;
if (!is_file($path)) json_response(['success' => false, 'message' => 'Backup not found.'], 404);
if (!unlink($path)) json_response(['success' => false, 'message' => 'Unable to delete the backup.'], 500);
log_activity($user, 'Backup', 'DELETE', 'Deleted system backup', $filename);

json_response(['success' => true, 'message' => 'Backup deleted.']);

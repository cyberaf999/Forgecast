<?php

declare(strict_types=1);

require_once __DIR__ . '/helpers.php';

require_method('GET');
$user = require_auth('manager');
try {
    $filename = backup_safe_filename((string) ($_GET['file'] ?? ''));
} catch (InvalidArgumentException $exception) {
    json_response(['success' => false, 'message' => $exception->getMessage()], 422);
}
$path = backup_storage_directory() . '/' . $filename;
if (!is_file($path)) json_response(['success' => false, 'message' => 'Backup not found.'], 404);

log_activity($user, 'Backup', 'UPDATE', 'Downloaded system backup', $filename);
header('Content-Type: application/gzip');
header('Content-Disposition: attachment; filename="' . $filename . '"');
header('Content-Length: ' . (string) filesize($path));
header('X-Content-Type-Options: nosniff');
readfile($path);
exit;

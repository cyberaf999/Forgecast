<?php

declare(strict_types=1);

require_once __DIR__ . '/helpers.php';

require_method('POST');
$user = require_auth('manager');
$password = (string) ($_POST['current_password'] ?? '');
try {
    verify_backup_password($user, $password);
} catch (InvalidArgumentException $exception) {
    json_response(['success' => false, 'message' => $exception->getMessage()], 422);
} catch (DomainException $exception) {
    json_response(['success' => false, 'message' => $exception->getMessage()], 403);
}

$upload = $_FILES['backup_file'] ?? null;
if (!is_array($upload) || (int) ($upload['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) {
    json_response(['success' => false, 'message' => 'Select a valid backup file.'], 422);
}
if ((int) ($upload['size'] ?? 0) <= 0 || (int) $upload['size'] > FORGECAST_BACKUP_MAX_BYTES) {
    json_response(['success' => false, 'message' => 'Backup must be no larger than 250MB.'], 422);
}
$originalName = basename((string) ($upload['name'] ?? ''));
if (!str_ends_with(strtolower($originalName), '.tar.gz')) {
    json_response(['success' => false, 'message' => 'Only FORGECAST .tar.gz backups can be restored.'], 422);
}

$workspace = backup_temp_directory();
$uploadedPath = $workspace . '/uploaded.tar.gz';
try {
    if (!move_uploaded_file((string) $upload['tmp_name'], $uploadedPath)) {
        throw new RuntimeException('Unable to read the uploaded backup.');
    }
    extract_and_validate_backup($uploadedPath, $workspace . '/validation');
    create_forgecast_backup($user, true);
    restore_forgecast_backup($uploadedPath);
    $restoreActor = $user;
    $restoreActor['id'] = 0;
    log_activity($restoreActor, 'Backup', 'RESTORE', 'Restored system backup', $originalName);
    db()->exec('UPDATE users SET session_version = session_version + 1');
    $_SESSION = [];
    session_destroy();
    json_response(['success' => true, 'message' => 'Backup restored successfully. Sign in again to continue.', 'reauthenticate' => true]);
} finally {
    backup_remove_tree($workspace);
}

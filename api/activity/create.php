<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/helpers.php';

require_method('POST');
$user = require_auth('admin');
ensure_activity_logs_table();

$data = request_data();
$category = trim((string) ($data['category'] ?? 'system'));
$activityType = strtoupper(trim((string) ($data['activity_type'] ?? 'UPDATE')));
$action = trim((string) ($data['action'] ?? 'Updated system'));
$details = trim((string) ($data['details'] ?? ''));
$oldValue = isset($data['old_value']) ? (string) $data['old_value'] : null;
$newValue = isset($data['new_value']) ? (string) $data['new_value'] : null;

if ($action === '') {
    json_response([
        'success' => false,
        'message' => 'Activity action is required.',
    ], 422);
}

$allowedCategories = ['settings', 'products', 'stock', 'suppliers', 'accounts', 'reports', 'auth', 'system'];
if (!in_array($category, $allowedCategories, true)) {
    $category = 'system';
}

$allowedTypes = ['CREATE', 'UPDATE', 'DELETE', 'ARCHIVE', 'RESTORE', 'LOGIN', 'LOGOUT', 'FAILED_LOGIN', 'SYSTEM'];
if (!in_array($activityType, $allowedTypes, true)) {
    $activityType = 'UPDATE';
}

log_activity($user, $category, $activityType, $action, $details, $oldValue, $newValue);

json_response([
    'success' => true,
    'id' => (int) db()->lastInsertId(),
]);

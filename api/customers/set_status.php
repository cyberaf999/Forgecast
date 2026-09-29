<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../activity/helpers.php';

require_method('POST');
$user = require_auth('manager');

$data = request_data();
$id = (int) ($data['id'] ?? 0);
$action = trim((string) ($data['action'] ?? ''));

// Customers are archived, never deleted: their sales keep pointing at them.
if ($id <= 0 || !in_array($action, ['archive', 'restore'], true)) {
    json_response(['success' => false, 'message' => 'Invalid customer action.'], 422);
}

$statement = db()->prepare('SELECT id, name, is_archived FROM customers WHERE id = :id LIMIT 1');
$statement->execute(['id' => $id]);
$customer = $statement->fetch();

if (!$customer) {
    json_response(['success' => false, 'message' => 'Customer not found.'], 404);
}

try {
    if ($action === 'archive') {
        $update = db()->prepare('UPDATE customers SET is_archived = 1, archived_at = NOW() WHERE id = :id');
        $message = 'Customer archived.';
    } else {
        $update = db()->prepare('UPDATE customers SET is_archived = 0, archived_at = NULL WHERE id = :id');
        $message = 'Customer restored.';
    }
    $update->execute(['id' => $id]);

    log_activity(
        $user,
        'customers',
        $action === 'archive' ? 'ARCHIVE' : 'RESTORE',
        $action === 'archive' ? 'Archived customer' : 'Restored customer',
        (string) $customer['name'],
        json_encode($customer, JSON_UNESCAPED_UNICODE)
    );

    json_response(['success' => true, 'message' => $message]);
} catch (Throwable $exception) {
    forgecast_log('unhandled endpoint error', $exception);
    json_response(['success' => false, 'message' => 'Failed to update customer.'], 500);
}

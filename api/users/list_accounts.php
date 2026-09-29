<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

require_method('GET');
$currentUser = require_auth('manager');

$view = strtolower(trim((string) ($_GET['view'] ?? 'active')));
$isAllView = $view === 'all';
$isDisabledView = $view === 'disabled';
$isArchivedView = $view === 'archived';

function mask_email(?string $email): string
{
    $email = trim((string) $email);

    if ($email === '' || !str_contains($email, '@')) {
        return '-';
    }

    [$name, $domain] = explode('@', $email, 2);
    $visible = substr($name, 0, 2);

    return $visible . str_repeat('*', max(3, strlen($name) - 2)) . '@' . $domain;
}

function mask_contact(?string $contactNumber): string
{
    $contactNumber = trim((string) $contactNumber);

    if ($contactNumber === '') {
        return '-';
    }

    $digits = preg_replace('/\D+/', '', $contactNumber);

    if (strlen($digits) <= 4) {
        return str_repeat('*', strlen($digits));
    }

    return substr($digits, 0, 2) . str_repeat('*', max(4, strlen($digits) - 6)) . substr($digits, -4);
}

$managedRoles = 'role IN ("manager", "cashier") AND id <> :current_user_id';

$summaryStatement = db()->prepare(
    "SELECT
        COUNT(*) AS total_count,
        SUM(CASE WHEN is_archived = 0 AND is_active = 1 THEN 1 ELSE 0 END) AS active_count,
        SUM(CASE WHEN is_archived = 0 AND is_active = 0 THEN 1 ELSE 0 END) AS disabled_count,
        SUM(CASE WHEN is_archived = 1 THEN 1 ELSE 0 END) AS archived_count
     FROM users
     WHERE {$managedRoles}"
);
$summaryStatement->execute([
    'current_user_id' => (int) ($currentUser['id'] ?? 0),
]);
$summary = $summaryStatement->fetch() ?: [];

$whereClause = $isAllView
    ? $managedRoles
    : ($isDisabledView
    ? $managedRoles . ' AND is_archived = 0 AND is_active = 0'
    : ($isArchivedView
    ? $managedRoles . ' AND is_archived = 1'
    : $managedRoles . ' AND is_archived = 0'));

$orderBy = $isAllView
    ? 'is_archived ASC, created_at DESC, id DESC'
    : ($isDisabledView
    ? 'disabled_at DESC, updated_at DESC, id DESC'
    : ($isArchivedView
    ? 'archived_at DESC, updated_at DESC, id DESC'
    : 'created_at DESC, id DESC'));

$statement = db()->prepare(
    "SELECT id, username, role, full_name, email, email_verified_at, contact_number, is_active, is_archived, disabled_at, archived_at, created_at
     FROM users
     WHERE {$whereClause}
     ORDER BY {$orderBy}"
);
$statement->execute([
    'current_user_id' => (int) ($currentUser['id'] ?? 0),
]);

$accounts = array_map(static function (array $account) use ($isArchivedView, $isAllView): array {
    $isArchivedAccount = (bool) $account['is_archived'];
    $isDisabledAccount = !$isArchivedAccount && !(bool) $account['is_active'];
    $maskSensitiveInfo = $isArchivedView || ($isAllView && $isArchivedAccount);

    return [
        'id' => (int) $account['id'],
        'username' => $account['username'],
        'role' => $account['role'],
        'full_name' => $account['full_name'],
        'email' => $maskSensitiveInfo ? mask_email($account['email']) : $account['email'],
        'email_verified' => $account['email_verified_at'] !== null,
        'contact_number' => $maskSensitiveInfo ? mask_contact($account['contact_number']) : $account['contact_number'],
        'status' => $isArchivedAccount ? 'archived' : ($isDisabledAccount ? 'disabled' : 'active'),
        'is_archived' => $isArchivedAccount,
        'disabled_at' => $account['disabled_at'],
        'archived_at' => $account['archived_at'],
        'created_at' => $account['created_at'],
    ];
}, $statement->fetchAll());

json_response([
    'success' => true,
    'view' => $isAllView ? 'all' : ($isDisabledView ? 'disabled' : ($isArchivedView ? 'archived' : 'active')),
    'accounts' => $accounts,
    'summary' => [
        'total_count' => (int) ($summary['total_count'] ?? 0),
        'active_count' => (int) ($summary['active_count'] ?? 0),
        'disabled_count' => (int) ($summary['disabled_count'] ?? 0),
        'archived_count' => (int) ($summary['archived_count'] ?? 0),
    ],
]);

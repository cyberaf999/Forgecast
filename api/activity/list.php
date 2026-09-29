<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/helpers.php';

require_method('GET');
require_auth('manager');

$limit = max(1, min(100, (int) ($_GET['limit'] ?? 20)));
$page = max(1, (int) ($_GET['page'] ?? 1));
$offset = ($page - 1) * $limit;
$category = trim((string) ($_GET['category'] ?? ''));
$activityType = strtoupper(trim((string) ($_GET['activity_type'] ?? '')));
$search = trim((string) ($_GET['search'] ?? ''));
$dateFrom = trim((string) ($_GET['date_from'] ?? ''));
$dateTo = trim((string) ($_GET['date_to'] ?? ''));

$where = [];
$params = [];

if ($category !== '') {
    $where[] = 'category = :category';
    $params['category'] = $category;
}

if ($activityType !== '') {
    $where[] = 'activity_type = :activity_type';
    $params['activity_type'] = $activityType;
}

if ($search !== '') {
    // These columns are utf8mb4_general_ci, a collation that gives every character
    // above the BMP the same sort weight, so one emoji matches any other: searching
    // a face returned the rows holding a different face. utf8mb4_unicode_ci tells
    // them apart and is still case-insensitive, so a name typed in any case is
    // found. Measured on MariaDB 10.4: '😍' LIKE '%😀%' is true under general_ci
    // and false under unicode_ci, while 'Maria Santos' LIKE '%maria san%' holds
    // under both. A '%term%' pattern uses no index either way.
    $columns = [
        'user_name', 'user_role', 'category', 'activity_type',
        'action', 'details', 'old_value', 'new_value', 'ip_address',
    ];
    $comparisons = array_map(
        static fn (string $column): string => $column . ' LIKE :search COLLATE utf8mb4_unicode_ci',
        $columns
    );
    $where[] = '(' . implode(' OR ', $comparisons) . ')';
    $params['search'] = '%' . $search . '%';
}

if ($dateFrom !== '') {
    $where[] = 'created_at >= :date_from';
    $params['date_from'] = $dateFrom . ' 00:00:00';
}

if ($dateTo !== '') {
    $where[] = 'created_at <= :date_to';
    $params['date_to'] = $dateTo . ' 23:59:59';
}

$whereSql = $where ? ' WHERE ' . implode(' AND ', $where) : '';
$countStatement = db()->prepare('SELECT COUNT(*) AS total FROM activity_logs' . $whereSql);
$countStatement->execute($params);
$total = (int) ($countStatement->fetch()['total'] ?? 0);

$sql = 'SELECT id, user_id, user_name, user_role, category, activity_type, action, details, old_value, new_value, ip_address, user_agent, created_at
        FROM activity_logs' . $whereSql . '
        ORDER BY created_at DESC, id DESC
        LIMIT ' . $limit . ' OFFSET ' . $offset;

$statement = db()->prepare($sql);
$statement->execute($params);

json_response([
    'success' => true,
    'logs' => $statement->fetchAll(),
    'pagination' => [
        'page' => $page,
        'limit' => $limit,
        'total' => $total,
        'total_pages' => max(1, (int) ceil($total / $limit)),
    ],
]);

<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/helpers.php';

require_method('GET');
require_auth('admin');
ensure_activity_logs_table();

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
    $where[] = '(user_name LIKE :search OR user_role LIKE :search OR category LIKE :search OR activity_type LIKE :search OR action LIKE :search OR details LIKE :search OR old_value LIKE :search OR new_value LIKE :search OR ip_address LIKE :search)';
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

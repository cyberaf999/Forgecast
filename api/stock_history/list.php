<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/helpers.php';

require_method('GET');
require_auth('manager');

$search = trim((string) ($_GET['search'] ?? ''));
$type = strtoupper(trim((string) ($_GET['type'] ?? '')));
$startDate = trim((string) ($_GET['start_date'] ?? ''));
$endDate = trim((string) ($_GET['end_date'] ?? ''));
$showAll = filter_var($_GET['all'] ?? false, FILTER_VALIDATE_BOOLEAN);
$page = max(1, (int) ($_GET['page'] ?? 1));
$limit = min(50, max(5, (int) ($_GET['limit'] ?? 10)));
$offset = ($page - 1) * $limit;

$where = [];
$params = [];

if ($search !== '') {
    $where[] = '(im.product_code LIKE :search OR im.product_name LIKE :search OR im.reference_no LIKE :search OR im.remarks LIKE :search)';
    $params['search'] = '%' . $search . '%';
}

$allowedTypes = ['STOCK_IN', 'SALE', 'RETURN', 'ADJUSTMENT'];
if ($type !== '' && in_array($type, $allowedTypes, true)) {
    $where[] = 'im.movement_type = :type';
    $params['type'] = $type;
}

if ($startDate !== '') {
    $where[] = 'DATE(im.created_at) >= :start_date';
    $params['start_date'] = $startDate;
}

if ($endDate !== '') {
    $where[] = 'DATE(im.created_at) <= :end_date';
    $params['end_date'] = $endDate;
}

$whereSql = $where ? 'WHERE ' . implode(' AND ', $where) : '';

$countStatement = db()->prepare("SELECT COUNT(*) FROM stock_history im $whereSql");
$countStatement->execute($params);
$totalRecords = (int) $countStatement->fetchColumn();
$totalPages = $showAll ? 1 : max(1, (int) ceil($totalRecords / $limit));
$page = $showAll ? 1 : min($page, $totalPages);
$offset = $showAll ? 0 : ($page - 1) * $limit;
$limitSql = $showAll ? '' : 'LIMIT :limit OFFSET :offset';

$sql = "SELECT im.*, COALESCE(u.full_name, u.username, 'System') AS user_name, u.role AS user_role
        FROM stock_history im
        LEFT JOIN users u ON u.id = im.created_by
        $whereSql
        ORDER BY im.created_at DESC, im.id DESC
        $limitSql";

$statement = db()->prepare($sql);
foreach ($params as $key => $value) {
    $statement->bindValue(':' . $key, $value);
}
if (!$showAll) {
    $statement->bindValue(':limit', $limit, PDO::PARAM_INT);
    $statement->bindValue(':offset', $offset, PDO::PARAM_INT);
}
$statement->execute();

$movements = array_map(static function (array $row): array {
    return [
        'id' => (int) $row['id'],
        'product_id' => (int) $row['product_id'],
        'product_code' => $row['product_code'],
        'product_name' => $row['product_name'],
        'movement_type' => $row['movement_type'],
        'reference_type' => $row['reference_type'],
        'reference_id' => $row['reference_id'] !== null ? (int) $row['reference_id'] : null,
        'reference_no' => $row['reference_no'],
        'quantity_change' => number_format((float) $row['quantity_change'], 2, '.', ''),
        'stock_before' => number_format((float) $row['stock_before'], 2, '.', ''),
        'stock_after' => number_format((float) $row['stock_after'], 2, '.', ''),
        'unit' => $row['unit'],
        'remarks' => $row['remarks'],
        'user_name' => $row['user_name'],
        'user_role' => $row['user_role'],
        'created_at' => $row['created_at'],
    ];
}, $statement->fetchAll());

json_response([
    'success' => true,
    'movements' => $movements,
    'pagination' => [
        'page' => $page,
        'total_pages' => $totalPages,
        'total_records' => $totalRecords,
        'limit' => $showAll ? $totalRecords : $limit,
    ],
]);

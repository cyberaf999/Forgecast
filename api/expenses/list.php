<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/helpers.php';

require_method('GET');
require_auth('manager');

$startDate = trim((string) ($_GET['start_date'] ?? ''));
$endDate = trim((string) ($_GET['end_date'] ?? ''));
$search = trim((string) ($_GET['search'] ?? ''));
$category = trim((string) ($_GET['category'] ?? ''));
$status = strtolower(trim((string) ($_GET['status'] ?? 'all')));
$page = max(1, (int) ($_GET['page'] ?? 1));
$limit = min(1000, max(5, (int) ($_GET['limit'] ?? 10)));
$categories = ['Rent', 'Utilities', 'Salaries', 'Delivery', 'Supplies', 'Maintenance', 'Other'];
$statuses = ['all', 'recorded', 'voided'];
$hasDateRange = $startDate !== '' && $endDate !== '';
if (mb_strlen($search) > 100) {
    json_response(['success' => false, 'message' => 'Search text must be 100 characters or fewer.'], 422);
}
if (($startDate === '') !== ($endDate === '')) {
    json_response(['success' => false, 'message' => 'Both start and end dates are required.'], 422);
}
if ($hasDateRange) {
    $start = DateTimeImmutable::createFromFormat('Y-m-d', $startDate);
    $end = DateTimeImmutable::createFromFormat('Y-m-d', $endDate);
    if (!$start || $start->format('Y-m-d') !== $startDate || !$end || $end->format('Y-m-d') !== $endDate || $start > $end) {
        json_response(['success' => false, 'message' => 'Please select a valid date range.'], 422);
    }
}
if ($category !== '' && !in_array($category, $categories, true)) {
    json_response(['success' => false, 'message' => 'Invalid expense category filter.'], 422);
}
if (!in_array($status, $statuses, true)) {
    json_response(['success' => false, 'message' => 'Invalid expense status filter.'], 422);
}

$where = [];
$params = [];
if ($hasDateRange) {
    $where[] = 'e.expense_date BETWEEN :start_date AND :end_date';
    $params['start_date'] = $startDate;
    $params['end_date'] = $endDate;
}
if ($search !== '') {
    $where[] = '(e.description LIKE :search OR e.payee LIKE :search OR e.reference_no LIKE :search OR e.notes LIKE :search)';
    $params['search'] = '%' . $search . '%';
}
if ($category !== '') {
    $where[] = 'e.category = :category';
    $params['category'] = $category;
}
if ($status === 'recorded') {
    $where[] = 'e.deleted_at IS NULL';
} elseif ($status === 'voided') {
    $where[] = 'e.deleted_at IS NOT NULL';
}
$whereSql = $where ? implode(' AND ', $where) : '1 = 1';

$countStatement = db()->prepare("SELECT COUNT(*) FROM expenses e WHERE {$whereSql}");
$countStatement->execute($params);
$totalRecords = (int) $countStatement->fetchColumn();
$totalPages = max(1, (int) ceil($totalRecords / $limit));
$page = min($page, $totalPages);
$offset = ($page - 1) * $limit;

$expenseSummary = db()->prepare(
    "SELECT
        COALESCE(SUM(CASE WHEN e.deleted_at IS NULL THEN e.amount ELSE 0 END), 0) AS total_expenses,
        SUM(CASE WHEN e.deleted_at IS NULL THEN 1 ELSE 0 END) AS recorded_count,
        SUM(CASE WHEN e.deleted_at IS NOT NULL THEN 1 ELSE 0 END) AS voided_count,
        COALESCE(AVG(CASE WHEN e.deleted_at IS NULL THEN e.amount END), 0) AS average_expense
     FROM expenses e
     WHERE {$whereSql}"
);
$expenseSummary->execute($params);
$summary = $expenseSummary->fetch() ?: [];

$listStatement = db()->prepare(
    "SELECT e.id, e.expense_date, e.category, e.description, e.amount,
            e.payee, e.payment_method, e.reference_no, e.notes, e.created_at,
            e.deleted_at, e.delete_reason,
            CASE WHEN e.deleted_at IS NULL THEN 'recorded' ELSE 'voided' END AS status,
            COALESCE(u.full_name, u.username, 'User') AS recorded_by,
            COALESCE(v.full_name, v.username, '') AS voided_by
     FROM expenses e
     LEFT JOIN users u ON u.id = e.created_by
     LEFT JOIN users v ON v.id = e.deleted_by
     WHERE {$whereSql}
     ORDER BY e.expense_date DESC, e.created_at DESC, e.id DESC
     LIMIT {$limit} OFFSET {$offset}"
);
$listStatement->execute($params);
$lockDays = expense_lock_days();
$expenses = array_map(static function (array $row) use ($lockDays): array {
    $row['id'] = (int) $row['id'];
    $row['amount'] = number_format((float) $row['amount'], 2, '.', '');
    $row['reference_no'] = $row['reference_no'] ?: '';
    $row['notes'] = $row['notes'] ?: '';
    $row['delete_reason'] = $row['delete_reason'] ?: '';
    $row['voided_by'] = $row['voided_by'] ?: '';
    $row['is_locked'] = expense_is_locked((string) $row['expense_date'], $lockDays);
    return $row;
}, $listStatement->fetchAll());

json_response([
    'success' => true,
    'expenses' => $expenses,
    'summary' => [
        'total_expenses' => number_format((float) ($summary['total_expenses'] ?? 0), 2, '.', ''),
        'recorded_count' => (int) ($summary['recorded_count'] ?? 0),
        'voided_count' => (int) ($summary['voided_count'] ?? 0),
        'average_expense' => number_format((float) ($summary['average_expense'] ?? 0), 2, '.', ''),
    ],
    'lock_days' => $lockDays,
    'pagination' => ['page' => $page, 'limit' => $limit, 'total_records' => $totalRecords, 'total_pages' => $totalPages],
]);

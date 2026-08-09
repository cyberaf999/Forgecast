<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

require_method('GET');
require_auth('admin');

$startDate = trim((string) ($_GET['start_date'] ?? ''));
$endDate = trim((string) ($_GET['end_date'] ?? ''));
$search = trim((string) ($_GET['search'] ?? ''));
$category = trim((string) ($_GET['category'] ?? ''));
$paymentMethod = trim((string) ($_GET['payment_method'] ?? ''));
$page = max(1, (int) ($_GET['page'] ?? 1));
$limit = min(1000, max(5, (int) ($_GET['limit'] ?? 10)));
$categories = ['Rent', 'Utilities', 'Salary', 'Salaries', 'Delivery', 'Supplies', 'Maintenance', 'Other'];
$paymentMethods = ['Cash', 'GCash', 'Bank Transfer', 'Other'];
$hasDateRange = $startDate !== '' && $endDate !== '';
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
if ($paymentMethod !== '' && !in_array($paymentMethod, $paymentMethods, true)) {
    json_response(['success' => false, 'message' => 'Invalid payment method filter.'], 422);
}

$where = [];
$params = [];
if ($hasDateRange) {
    $where[] = 'e.expense_date BETWEEN :start_date AND :end_date';
    $params['start_date'] = $startDate;
    $params['end_date'] = $endDate;
}
if ($search !== '') {
    $where[] = 'e.description LIKE :search';
    $params['search'] = '%' . $search . '%';
}
if ($category !== '') {
    $where[] = 'e.category = :category';
    $params['category'] = $category;
}
if ($paymentMethod !== '') {
    $where[] = 'e.payment_method = :payment_method';
    $params['payment_method'] = $paymentMethod;
}
$whereSql = $where ? implode(' AND ', $where) : '1 = 1';

$countStatement = db()->prepare("SELECT COUNT(*) FROM expenses e WHERE {$whereSql}");
$countStatement->execute($params);
$totalRecords = (int) $countStatement->fetchColumn();
$totalPages = max(1, (int) ceil($totalRecords / $limit));
$page = min($page, $totalPages);
$offset = ($page - 1) * $limit;

$expenseSummary = db()->prepare("SELECT COALESCE(SUM(e.amount), 0) FROM expenses e WHERE {$whereSql}");
$expenseSummary->execute($params);
$totalExpenses = (float) $expenseSummary->fetchColumn();

$monthStart = date('Y-m-01');
$monthEnd = date('Y-m-t');
$monthlyStatement = db()->prepare('SELECT COALESCE(SUM(amount), 0) FROM expenses WHERE expense_date BETWEEN :month_start AND :month_end');
$monthlyStatement->execute(['month_start' => $monthStart, 'month_end' => $monthEnd]);
$totalExpensesThisMonth = (float) $monthlyStatement->fetchColumn();
$totalEntries = (int) db()->query('SELECT COUNT(*) FROM expenses')->fetchColumn();

$listStatement = db()->prepare(
    "SELECT e.id, e.expense_date, e.category, e.description, e.amount, e.payment_method,
            e.payee, e.reference_no, e.notes, e.created_at,
            COALESCE(u.full_name, u.username, 'User') AS recorded_by
     FROM expenses e
     LEFT JOIN users u ON u.id = e.created_by
     WHERE {$whereSql}
     ORDER BY e.expense_date DESC, e.created_at DESC, e.id DESC
     LIMIT {$limit} OFFSET {$offset}"
);
$listStatement->execute($params);
$expenses = array_map(static function (array $row): array {
    $row['id'] = (int) $row['id'];
    $row['amount'] = number_format((float) $row['amount'], 2, '.', '');
    $row['reference_no'] = $row['reference_no'] ?: '';
    $row['notes'] = $row['notes'] ?: '';
    return $row;
}, $listStatement->fetchAll());

$grossSql = 'SELECT COALESCE(SUM(si.subtotal - (si.quantity * si.cost_per_unit_snapshot)), 0)
             FROM sale_items si INNER JOIN sales s ON s.id = si.sale_id';
$grossParams = [];
if ($hasDateRange) {
    $grossSql .= ' WHERE DATE(s.sale_date) BETWEEN :start_date AND :end_date';
    $grossParams = ['start_date' => $startDate, 'end_date' => $endDate];
}
$grossStatement = db()->prepare($grossSql);
$grossStatement->execute($grossParams);
$grossProfit = (float) $grossStatement->fetchColumn();

json_response([
    'success' => true,
    'expenses' => $expenses,
    'summary' => [
        'gross_profit' => number_format($grossProfit, 2, '.', ''),
        'total_expenses' => number_format($totalExpenses, 2, '.', ''),
        'total_expenses_this_month' => number_format($totalExpensesThisMonth, 2, '.', ''),
        'total_entries' => $totalEntries,
        'net_profit' => number_format($grossProfit - $totalExpenses, 2, '.', ''),
        'total_records' => $totalRecords,
    ],
    'pagination' => ['page' => $page, 'limit' => $limit, 'total_records' => $totalRecords, 'total_pages' => $totalPages],
]);

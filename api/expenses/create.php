<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../activity/helpers.php';

require_method('POST');
$user = require_auth('manager');
$data = request_data();

$expenseDate = trim((string) ($data['expense_date'] ?? ''));
$category = trim((string) ($data['category'] ?? ''));
$description = trim((string) ($data['description'] ?? ''));
$amount = $data['amount'] ?? null;
$paymentMethod = trim((string) ($data['payment_method'] ?? ''));
$payee = trim((string) ($data['payee'] ?? ''));
$referenceNo = trim((string) ($data['reference_no'] ?? ''));
$notes = trim((string) ($data['notes'] ?? ''));
$categories = ['Rent', 'Utilities', 'Salaries', 'Delivery', 'Supplies', 'Maintenance', 'Other'];
$paymentMethods = ['Cash', 'GCash', 'Bank Transfer', 'Other'];

$date = DateTimeImmutable::createFromFormat('Y-m-d', $expenseDate);
if (!$date || $date->format('Y-m-d') !== $expenseDate || $expenseDate > date('Y-m-d')) {
    json_response(['success' => false, 'message' => 'Please select a valid expense date that is not in the future.'], 422);
}
if (!in_array($category, $categories, true)) {
    json_response(['success' => false, 'message' => 'Please select a valid expense category.'], 422);
}
if ($description === '' || mb_strlen($description) > 180) {
    json_response(['success' => false, 'message' => 'Description is required and must be 180 characters or fewer.'], 422);
}
if (!is_numeric((string) $amount) || (float) $amount <= 0 || (float) $amount > 9999999999.99) {
    json_response(['success' => false, 'message' => 'Please enter a valid positive expense amount.'], 422);
}
if (!in_array($paymentMethod, $paymentMethods, true)) {
    json_response(['success' => false, 'message' => 'Please select a valid payment method.'], 422);
}
if ($payee === '' || mb_strlen($payee) > 120) {
    json_response(['success' => false, 'message' => 'Payee or vendor is required and must be 120 characters or fewer.'], 422);
}
if (mb_strlen($referenceNo) > 80 || mb_strlen($notes) > 255) {
    json_response(['success' => false, 'message' => 'Reference or notes are too long.'], 422);
}

try {
    db()->beginTransaction();
    $statement = db()->prepare(
        'INSERT INTO expenses (expense_date, category, description, amount, payment_method, payee, reference_no, notes, created_by)
         VALUES (:expense_date, :category, :description, :amount, :payment_method, :payee, :reference_no, :notes, :created_by)'
    );
    $statement->execute([
        'expense_date' => $expenseDate,
        'category' => $category,
        'description' => $description,
        'amount' => number_format((float) $amount, 2, '.', ''),
        'payment_method' => $paymentMethod,
        'payee' => $payee,
        'reference_no' => $referenceNo !== '' ? $referenceNo : null,
        'notes' => $notes !== '' ? $notes : null,
        'created_by' => (int) $user['id'],
    ]);

    $expenseId = (int) db()->lastInsertId();
    $activityDetails = json_encode([
        'expense_id' => $expenseId,
        'expense_date' => $expenseDate,
        'category' => $category,
        'description' => $description,
        'amount' => number_format((float) $amount, 2, '.', ''),
        'payment_method' => $paymentMethod,
    ], JSON_UNESCAPED_UNICODE);
    log_activity($user, 'expenses', 'CREATE', 'Recorded expense', "{$category}: {$description}", null, $activityDetails);
    db()->commit();
} catch (Throwable $exception) {
    if (db()->inTransaction()) db()->rollBack();
    server_error($exception, 'Failed to record expense.');
}

json_response(['success' => true, 'message' => 'Expense recorded successfully.', 'expense_id' => $expenseId], 201);

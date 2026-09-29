<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../activity/helpers.php';
require_once __DIR__ . '/helpers.php';

require_method('DELETE');
$user = require_auth('manager');
$data = request_data();
$expenseId = (int) ($data['id'] ?? 0);
$reason = trim((string) ($data['reason'] ?? ''));

if ($expenseId <= 0) {
    json_response(['success' => false, 'message' => 'Invalid expense record.'], 422);
}
if ($reason === '' || mb_strlen($reason) > 255) {
    json_response(['success' => false, 'message' => 'Void reason is required and must be 255 characters or fewer.'], 422);
}

$statement = db()->prepare('SELECT * FROM expenses WHERE id = :id AND deleted_at IS NULL LIMIT 1');
$statement->execute(['id' => $expenseId]);
$expense = $statement->fetch();
if (!$expense) {
    json_response(['success' => false, 'message' => 'Expense record not found.'], 404);
}
$lockDays = expense_lock_days();
if (expense_is_locked((string) $expense['expense_date'], $lockDays)) {
    expense_locked_response($lockDays, 'voided');
}

try {
    db()->beginTransaction();
    $delete = db()->prepare(
        'UPDATE expenses SET deleted_at = NOW(), deleted_by = :deleted_by, delete_reason = :delete_reason WHERE id = :id'
    );
    $delete->execute([
        'id' => $expenseId,
        'deleted_by' => (int) $user['id'],
        'delete_reason' => $reason,
    ]);
    $activityDetails = json_encode([
        'expense_id' => $expenseId,
        'description' => (string) $expense['description'],
        'amount' => number_format((float) $expense['amount'], 2, '.', ''),
        'void_reason' => $reason,
    ], JSON_UNESCAPED_UNICODE);
    log_activity($user, 'expenses', 'DELETE', 'Voided expense', "{$expense['description']} — {$reason}", json_encode($expense, JSON_UNESCAPED_UNICODE), $activityDetails);
    db()->commit();
} catch (Throwable $exception) {
    if (db()->inTransaction()) db()->rollBack();
    server_error($exception, 'Failed to void expense.');
}

json_response(['success' => true, 'message' => 'Expense voided and retained in the audit history.']);

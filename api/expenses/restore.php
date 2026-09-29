<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../activity/helpers.php';
require_once __DIR__ . '/helpers.php';

require_method('POST');
$user = require_auth('manager');
$data = request_data();
$expenseId = (int) ($data['id'] ?? 0);
$reason = trim((string) ($data['reason'] ?? ''));

if ($expenseId <= 0) {
    json_response(['success' => false, 'message' => 'Invalid expense record.'], 422);
}
if ($reason === '' || mb_strlen($reason) > 255) {
    json_response(['success' => false, 'message' => 'Restore reason is required and must be 255 characters or fewer.'], 422);
}

$statement = db()->prepare('SELECT * FROM expenses WHERE id = :id AND deleted_at IS NOT NULL LIMIT 1');
$statement->execute(['id' => $expenseId]);
$expense = $statement->fetch();
if (!$expense) {
    json_response(['success' => false, 'message' => 'Voided expense record not found.'], 404);
}
$lockDays = expense_lock_days();
if (expense_is_locked((string) $expense['expense_date'], $lockDays)) {
    expense_locked_response($lockDays, 'restored');
}

try {
    db()->beginTransaction();
    $restore = db()->prepare(
        'UPDATE expenses
         SET deleted_at = NULL, deleted_by = NULL, delete_reason = NULL
         WHERE id = :id AND deleted_at IS NOT NULL'
    );
    $restore->execute(['id' => $expenseId]);
    if ($restore->rowCount() !== 1) {
        throw new RuntimeException('Expense is no longer voided.');
    }

    $activityAudit = [
        'expense_id' => $expenseId,
        'description' => (string) $expense['description'],
        'amount' => number_format((float) $expense['amount'], 2, '.', ''),
        'restore_reason' => $reason,
        'previous_void_reason' => (string) ($expense['delete_reason'] ?? ''),
        'previous_voided_at' => (string) ($expense['deleted_at'] ?? ''),
        'previous_voided_by' => (int) ($expense['deleted_by'] ?? 0),
    ];
    $restoredExpense = $expense;
    $restoredExpense['deleted_at'] = null;
    $restoredExpense['deleted_by'] = null;
    $restoredExpense['delete_reason'] = null;
    log_activity(
        $user,
        'expenses',
        'RESTORE',
        'Restored expense',
        "{$expense['description']} — {$reason}",
        json_encode($expense, JSON_UNESCAPED_UNICODE),
        json_encode(['expense' => $restoredExpense, 'audit' => $activityAudit], JSON_UNESCAPED_UNICODE)
    );
    db()->commit();
} catch (Throwable $exception) {
    if (db()->inTransaction()) db()->rollBack();
    server_error($exception, 'Failed to restore expense.');
}

json_response(['success' => true, 'message' => 'Expense restored successfully.']);

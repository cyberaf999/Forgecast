<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../activity/helpers.php';

require_method('DELETE');
$user = require_auth('admin');
$data = request_data();
$expenseId = (int) ($data['id'] ?? 0);

if ($expenseId <= 0) {
    json_response(['success' => false, 'message' => 'Invalid expense record.'], 422);
}

$statement = db()->prepare('SELECT * FROM expenses WHERE id = :id LIMIT 1');
$statement->execute(['id' => $expenseId]);
$expense = $statement->fetch();
if (!$expense) {
    json_response(['success' => false, 'message' => 'Expense record not found.'], 404);
}

$delete = db()->prepare('DELETE FROM expenses WHERE id = :id');
$delete->execute(['id' => $expenseId]);
log_activity($user, 'expenses', 'DELETE', 'Deleted expense', (string) $expense['description'], json_encode($expense, JSON_UNESCAPED_UNICODE), null);

json_response(['success' => true, 'message' => 'Expense deleted successfully.']);

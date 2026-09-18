<?php

declare(strict_types=1);

require_once __DIR__ . '/../settings/helpers.php';

function expense_lock_days(): int
{
    return max(1, (int) (store_settings_row()['expense_lock_days'] ?? 30));
}

/**
 * An expense is locked once its expense date is more than $lockDays days
 * before today (Asia/Manila, set in bootstrap.php). With 30 days, an expense
 * dated exactly 30 days ago can still be voided; one dated 31 days ago cannot.
 */
function expense_is_locked(string $expenseDate, int $lockDays): bool
{
    $date = DateTimeImmutable::createFromFormat('!Y-m-d', substr($expenseDate, 0, 10));
    if (!$date) {
        return false;
    }

    return $date < (new DateTimeImmutable('today'))->modify("-{$lockDays} days");
}

function expense_locked_response(int $lockDays, string $action): void
{
    json_response([
        'success' => false,
        'message' => "This expense is locked. Expenses older than {$lockDays} days cannot be {$action}, so totals already reported stay the same.",
    ], 422);
}

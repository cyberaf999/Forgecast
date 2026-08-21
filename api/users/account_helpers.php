<?php

declare(strict_types=1);

function guard_last_active_admin(PDO $pdo, array $account): void
{
    if (($account['role'] ?? '') !== 'admin'
        || !(bool) ($account['is_active'] ?? false)
        || (bool) ($account['is_archived'] ?? false)) {
        return;
    }

    $statement = $pdo->prepare(
        'SELECT COUNT(*)
         FROM users
         WHERE role = "admin"
           AND is_active = 1
           AND is_archived = 0
           AND id <> :id'
    );
    $statement->execute(['id' => (int) ($account['id'] ?? 0)]);

    if ((int) $statement->fetchColumn() === 0) {
        json_response([
            'success' => false,
            'message' => 'At least one active administrator must remain.',
        ], 409);
    }
}

<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

require_method('GET');
require_auth('admin');

$statement = db()->query(
    "SELECT username
     FROM users
     WHERE username REGEXP '^cashier[0-9]+$'"
);

$usedNumbers = [];

foreach ($statement->fetchAll() as $row) {
    if (preg_match('/^cashier([0-9]+)$/', (string) $row['username'], $matches)) {
        $usedNumbers[(int) $matches[1]] = true;
    }
}

$nextNumber = 1;

while (isset($usedNumbers[$nextNumber])) {
    $nextNumber++;
}

json_response([
    'success' => true,
    'username' => 'cashier' . $nextNumber,
]);

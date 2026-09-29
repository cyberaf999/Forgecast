<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../auth/password_policy.php';

if (PHP_SAPI !== 'cli') {
    json_response(['success' => false, 'message' => 'Not found.'], 404);
}

$pdo = db();
$databaseName = config_value('FORGECAST_DB_NAME', 'napao_trading_db');
$tableCountStatement = $pdo->prepare(
    'SELECT COUNT(*) FROM information_schema.TABLES WHERE TABLE_SCHEMA = :database_name'
);
$tableCountStatement->execute(['database_name' => $databaseName]);
if ((int) $tableCountStatement->fetchColumn() > 0 && !in_array('--force', $argv ?? [], true)) {
    fwrite(STDERR, "Installation stopped: the database is not empty. Use database/migrate.php for upgrades.\n");
    exit(1);
}

$schema = file_get_contents(__DIR__ . '/../../database/schema.sql');

if ($schema === false) {
    json_response([
        'success' => false,
        'message' => 'Schema file not found.',
    ], 500);
}

$pdo->exec($schema);

$managerPassword = config_value('FORGECAST_INITIAL_ADMIN_PASSWORD');
if ($managerPassword === '') {
    $managerPassword = 'Tmp@' . bin2hex(random_bytes(8));
}

$users = [[
    'username' => config_value('FORGECAST_INITIAL_MANAGER_USERNAME', 'manager'),
    'password' => $managerPassword,
    'role' => 'manager',
    'full_name' => config_value('FORGECAST_INITIAL_MANAGER_NAME', 'Store Manager'),
]];

$statement = $pdo->prepare(
    'INSERT INTO users (username, password_hash, role, full_name, must_change_password)
     VALUES (:username, :password_hash, :role, :full_name, 1)
     ON DUPLICATE KEY UPDATE username = VALUES(username)'
);

foreach ($users as $user) {
    $statement->execute([
        'username' => $user['username'],
        'password_hash' => hash_account_password($user['password']),
        'role' => $user['role'],
        'full_name' => $user['full_name'],
    ]);
}

$recordMigration = $pdo->prepare('INSERT IGNORE INTO schema_migrations (migration) VALUES (:migration)');
foreach (glob(__DIR__ . '/../../database/migrations/*.sql') ?: [] as $migrationFile) {
    $recordMigration->execute(['migration' => basename($migrationFile)]);
}

fwrite(STDOUT, "Database installed. Initial manager username: {$users[0]['username']}\n");
fwrite(STDOUT, "Initial manager password: {$managerPassword}\nChange it immediately after signing in.\n");

<?php

declare(strict_types=1);

if (PHP_SAPI !== 'cli') {
    fwrite(STDERR, "This command can only run from the CLI.\n");
    exit(1);
}

require_once __DIR__ . '/../api/config/database.php';

$pdo = db();
$pdo->exec(
    'CREATE TABLE IF NOT EXISTS schema_migrations (
        migration VARCHAR(190) NOT NULL PRIMARY KEY,
        applied_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci'
);

$arguments = array_slice($argv, 1);
$baseline = in_array('--baseline-existing', $arguments, true);
$dryRun = in_array('--dry-run', $arguments, true);
$files = glob(__DIR__ . '/migrations/*.sql') ?: [];
sort($files, SORT_STRING);
$applied = array_flip($pdo->query('SELECT migration FROM schema_migrations')->fetchAll(PDO::FETCH_COLUMN));
$record = $pdo->prepare('INSERT INTO schema_migrations (migration) VALUES (:migration)');

foreach ($files as $file) {
    $name = basename($file);
    if (isset($applied[$name])) {
        continue;
    }

    if ($dryRun) {
        fwrite(STDOUT, ($baseline ? '[baseline] ' : '[apply] ') . $name . PHP_EOL);
        continue;
    }

    if (!$baseline) {
        $sql = file_get_contents($file);
        if ($sql === false) {
            throw new RuntimeException("Unable to read migration: {$name}");
        }
        $pdo->exec($sql);
    }

    $record->execute(['migration' => $name]);
    fwrite(STDOUT, ($baseline ? 'Baselined ' : 'Applied ') . $name . PHP_EOL);
}

fwrite(STDOUT, "Migration state is current.\n");

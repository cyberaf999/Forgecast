<?php
declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/helpers.php';

require_method('GET');
require_auth('admin');

$pdo = db();
ensure_inventory_options_table($pdo);
seed_inventory_options($pdo);

$stmt = $pdo->query("SELECT id, option_type, name FROM inventory_options WHERE is_active = 1 ORDER BY option_type ASC, name ASC");

$payload = [
    'category' => [],
    'unit' => [],
];

foreach ($stmt->fetchAll() as $row) {
    $type = (string) $row['option_type'];
    if (!isset($payload[$type])) {
        continue;
    }

    $name = (string) $row['name'];
    $payload[$type][] = [
        'id' => (int) $row['id'],
        'name' => $name,
        'used_count' => inventory_option_usage_count($pdo, $type, $name),
    ];
}

json_response([
    'success' => true,
    'categories' => $payload['category'],
    'units' => $payload['unit'],
]);

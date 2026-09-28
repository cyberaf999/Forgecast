<?php

declare(strict_types=1);

/**
 * What has changed, as a set of cheap markers.
 *
 * The admin dashboard is read by someone who is not the person ringing up sales,
 * so a sale made at the counter did not appear until the page was reloaded by
 * hand. Rather than re-fetch every table on a timer, the page asks this for a
 * marker per area and re-fetches only the area it is showing, and only when that
 * area's marker has moved.
 *
 * Each marker is opaque on purpose: the page compares it with the last one it saw
 * and never reads anything out of it. MAX(id) catches an insert, COUNT(*) catches
 * a delete, and MAX(updated_at) catches an edit in place - stock going down with a
 * sale, for instance, which changes no id and no row count.
 */

require_once __DIR__ . '/../bootstrap.php';

require_method('GET');
// require_auth('cashier') means cashier and nobody else, which would shut the
// administrator out of their own dashboard. Any signed-in user may ask; what they
// are told is decided by role below.
$user = require_auth();

$pdo = db();

/** One row of aggregates per area, joined into a marker string. */
$marker = static function (PDO $pdo, string $sql): string {
    $row = $pdo->query($sql)->fetch(PDO::FETCH_NUM) ?: [];
    return implode('|', array_map(static fn ($value): string => (string) ($value ?? ''), $row));
};

$areas = [
    'sales' => 'SELECT MAX(id), COUNT(*) FROM sales',
    'returns' => 'SELECT MAX(id), COUNT(*) FROM returns',
    // stock moves with every sale, so the timestamp is what catches it
    'products' => 'SELECT COUNT(*), MAX(updated_at) FROM products WHERE is_deleted = 0',
    'purchase_orders' => 'SELECT COUNT(*), MAX(updated_at) FROM purchase_orders',
    'stock_receipts' => 'SELECT MAX(id), COUNT(*) FROM purchase_batches',
    'expenses' => 'SELECT MAX(id), COUNT(*) FROM expenses',
    'customers' => 'SELECT COUNT(*), MAX(updated_at) FROM customers',
    'suppliers' => 'SELECT COUNT(*), MAX(updated_at) FROM suppliers',
    'users' => 'SELECT COUNT(*), MAX(updated_at) FROM users',
    'inventory_options' => 'SELECT COUNT(*), MAX(updated_at) FROM inventory_options',
    'activity' => 'SELECT MAX(id) FROM activity_logs',
];

// A cashier is told about the three areas their own screens show. Row counts for
// expenses, accounts and suppliers are not theirs to learn, and the counter has
// nothing that would use them.
$allowed = ($user['role'] ?? '') === 'admin'
    ? array_keys($areas)
    : ['sales', 'returns', 'products'];

$markers = [];
foreach ($areas as $area => $sql) {
    if (!in_array($area, $allowed, true)) {
        continue;
    }
    $markers[$area] = $marker($pdo, $sql);
}

json_response([
    'success' => true,
    'markers' => $markers,
]);

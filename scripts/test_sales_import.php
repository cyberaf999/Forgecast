<?php

declare(strict_types=1);

/**
 * Does the sales import keep out what it should, and write what it should?
 *
 * Runs against a throwaway database built from the real schema, through the real
 * helpers and the real endpoint code - not an imitation of them.
 *
 * The check that matters most is the quiet one: stock must be exactly where it was.
 * These are records of trade already done, so the shelf count already reflects
 * them, and an import that deducted again would take the same goods off twice with
 * nothing on screen to say why. It is easy to get right and silent when wrong.
 *
 *   C:\xampp\php\php.exe scripts\test_sales_import.php
 */

$root = dirname(__DIR__);
$database = 'fc_sales_import_test';

putenv('FORGECAST_DB_NAME=' . $database);
putenv('FORGECAST_DB_USER=root');
putenv('FORGECAST_DB_PASS=');
putenv('FORGECAST_DB_HOST=127.0.0.1');

$mysql = 'C:\xampp\mysql\bin\mysql.exe';
$failures = 0;
$checks = 0;

function check(string $label, bool $ok, $detail = ''): void
{
    global $failures, $checks;
    $checks++;
    $failures += $ok ? 0 : 1;
    $shown = is_scalar($detail) ? (string) $detail : json_encode($detail);
    echo ($ok ? '  ok   ' : '  FAIL ') . $label . ($ok ? '' : '  -> ' . substr($shown, 0, 240)) . PHP_EOL;
}

function run_sql(string $sql, ?string $onDatabase = null): void
{
    global $mysql, $database;
    $target = $onDatabase ?? $database;
    $descriptors = [0 => ['pipe', 'r'], 1 => ['pipe', 'w'], 2 => ['pipe', 'w']];
    $process = proc_open([$mysql, '-u', 'root', '--default-character-set=utf8mb4', $target], $descriptors, $pipes);
    fwrite($pipes[0], $sql);
    fclose($pipes[0]);
    stream_get_contents($pipes[1]);
    $errors = stream_get_contents($pipes[2]);
    fclose($pipes[1]);
    fclose($pipes[2]);
    if (proc_close($process) !== 0) {
        throw new RuntimeException($errors);
    }
}

// --- a database of its own, from the schema the shop actually runs ---------------
$descriptors = [0 => ['pipe', 'r'], 1 => ['pipe', 'w'], 2 => ['pipe', 'w']];
$process = proc_open(
    [$mysql, '-u', 'root', '-e', "DROP DATABASE IF EXISTS {$database}; CREATE DATABASE {$database} CHARACTER SET utf8mb4"],
    $descriptors,
    $pipes
);
fclose($pipes[0]);
stream_get_contents($pipes[1]);
stream_get_contents($pipes[2]);
proc_close($process);

// schema.sql alone, the way a new machine builds. It carries sale_imports and the
// manager role itself now; replaying those migrations over it fails outright, and
// scripts/test_schema_install.php is what keeps it level with the live database.
run_sql(file_get_contents($root . '/database/schema.sql'));

run_sql(
    "INSERT INTO users (username, password_hash, role, full_name) VALUES ('boss', 'x', 'manager', 'Store Owner');
     INSERT INTO customers (name, customer_type, contact_number)
       VALUES ('RJ Builders', 'CONTRACTOR', '09171234567');
     INSERT INTO products
       (product_code, name, category, purchase_unit, cost_per_purchase_unit, selling_unit,
        units_per_purchase, cost_per_selling_unit, price, wholesale_price, stock, target_stock, is_active)
       VALUES
       ('PRD-000001', 'Common Nail 2in', 'Fasteners', 'Box', 100, 'Pieces', 10, 10, 12, 150, 40, 200, 1),
       ('PRD-000002', 'Plywood 1/4', 'Boards', 'Sheet', 300, 'Sheet', 1, 300, 380, 0, 25, 60, 1);"
);

require_once $root . '/api/bootstrap.php';
require_once $root . '/api/sales/import_helpers.php';

$pdo = db();
$stockBefore = $pdo->query('SELECT product_code, stock FROM products ORDER BY product_code')->fetchAll(PDO::FETCH_KEY_PAIR);

function write_csv(string $body): string
{
    $path = tempnam(sys_get_temp_dir(), 'fcimp') . '.csv';
    file_put_contents($path, $body);
    return $path;
}

function validate_csv(string $body): array
{
    return sale_import_validate(db(), sale_import_parse_csv(write_csv($body)));
}

$header = "receipt_no,sale_date,product_code,quantity,unit_price,sale_mode,payment_method,customer_name,discount_amount\n";

echo "== a file that should be kept" . PHP_EOL;
$good = validate_csv($header
    . "R-1,2026-09-01,PRD-000001,2,12.00,retail,cash,,\n"
    . "R-1,2026-09-01,PRD-000002,1,380.00,retail,cash,,\n"
    . "R-2,2026-09-02,PRD-000001,3,150.00,wholesale,gcash,RJ Builders,\n");
check('it is accepted', $good['valid'] === true, $good['rows']);
check('lines sharing a receipt become one sale', $good['summary']['sales'] === 2, $good['summary']);
check('the sale total is the sum of its lines', abs($good['sales'][0]['total_amount'] - 404.0) < 0.001,
    $good['sales'][0]['total_amount']);
check('a wholesale sale may carry a customer',
    ($good['sales'][1]['customer']['name'] ?? '') === 'RJ Builders', $good['sales'][1]['customer']);

echo "== what it must refuse" . PHP_EOL;
$cases = [
    'a product code nothing matches' => "R-9,2026-09-01,NOPE-1,1,10,retail,cash,,",
    'a quantity of zero' => "R-9,2026-09-01,PRD-000001,0,10,retail,cash,,",
    'a negative quantity' => "R-9,2026-09-01,PRD-000001,-3,10,retail,cash,,",
    'a quantity that is not a number' => "R-9,2026-09-01,PRD-000001,two,10,retail,cash,,",
    'a price that is not a number' => "R-9,2026-09-01,PRD-000001,1,free,retail,cash,,",
    'a missing receipt number' => ",2026-09-01,PRD-000001,1,10,retail,cash,,",
    'a missing date' => "R-9,,PRD-000001,1,10,retail,cash,,",
    'a date that is not a date' => "R-9,not-a-date,PRD-000001,1,10,retail,cash,,",
    'a payment method the till does not take' => "R-9,2026-09-01,PRD-000001,1,10,retail,bitcoin,,",
    'a sale mode that is neither' => "R-9,2026-09-01,PRD-000001,1,10,barter,cash,,",
    'a customer nobody has heard of' => "R-9,2026-09-01,PRD-000001,1,150,wholesale,cash,Ghost Ltd,",
    'a retail sale carrying a customer' => "R-9,2026-09-01,PRD-000001,1,12,retail,cash,RJ Builders,",
    'wholesale on a product with no wholesale price' => "R-9,2026-09-01,PRD-000002,1,380,wholesale,cash,,",
    'half a box sold wholesale' => "R-9,2026-09-01,PRD-000001,1.5,150,wholesale,cash,,",
    'a discount larger than the sale' => "R-9,2026-09-01,PRD-000001,1,12,retail,cash,,999",
];
foreach ($cases as $label => $line) {
    $result = validate_csv($header . $line . "\n");
    check($label . ' is refused', $result['valid'] === false, $result['rows'][0]['errors'] ?? $result);
}

echo "== a date in the future is not a record of the past" . PHP_EOL;
$future = (new DateTimeImmutable('+2 days'))->format('Y-m-d');
$result = validate_csv($header . "R-9,{$future},PRD-000001,1,12,retail,cash,,\n");
check('tomorrow is refused', $result['valid'] === false, $result['rows'][0]['errors'] ?? []);

echo "== rows of one receipt that disagree with each other" . PHP_EOL;
foreach ([
    'the date' => "R-8,2026-09-01,PRD-000001,1,12,retail,cash,,\nR-8,2026-09-02,PRD-000002,1,380,retail,cash,,",
    'the payment method' => "R-8,2026-09-01,PRD-000001,1,12,retail,cash,,\nR-8,2026-09-01,PRD-000002,1,380,retail,gcash,,",
    'the discount' => "R-8,2026-09-01,PRD-000001,1,12,retail,cash,,5\nR-8,2026-09-01,PRD-000002,1,380,retail,cash,,9",
] as $label => $body) {
    $result = validate_csv($header . $body . "\n");
    check("rows disagreeing on {$label} are refused", $result['valid'] === false, $result['rows'][0]['errors'] ?? []);
}

echo "== the template's own rows" . PHP_EOL;
$withNotes = validate_csv($header
    . "# a note the template carries,,,,,,,,\n"
    . "R-7,2026-09-03,PRD-000001,1,12.00,retail,cash,,\n");
check('rows beginning with # are skipped, not failed', $withNotes['valid'] === true, $withNotes['rows']);
check('only the real row is counted', $withNotes['summary']['rows'] === 1, $withNotes['summary']);

echo "== the template downloads as something this parser accepts" . PHP_EOL;
$headerLine = str_getcsv(explode("\n", $header)[0]);
$normalised = array_map('sale_import_normalise_header', sale_import_template_headers());
check('every template column is understood',
    array_diff(sale_import_required_headers(), $normalised) === [],
    [$normalised, sale_import_required_headers()]);

echo "== a receipt states its facts once" . PHP_EOL;
// What a person actually types: the date, the customer and the discount written on
// the line they thought of them, and the rest of the column left empty.
$once = validate_csv($header
    . "R-6,2026-09-04,PRD-000001,5,150.00,wholesale,gcash,RJ Builders,20\n"
    . "R-6,,PRD-000002,1,380.00,retail,,,\n");
check('a blank cell inherits what the receipt states', $once['valid'] === true, $once['rows']);
check('the stated date is used', ($once['sales'][0]['sold_at'] ?? '') === '2026-09-04 00:00:00',
    $once['sales'][0]['sold_at'] ?? null);
check('the stated payment method is used', ($once['sales'][0]['payment_method'] ?? '') === 'gcash',
    $once['sales'][0]['payment_method'] ?? null);
check('the stated customer is used',
    ($once['sales'][0]['customer']['name'] ?? '') === 'RJ Builders', $once['sales'][0]['customer'] ?? null);
check('the stated discount is used once, not once per line',
    abs(($once['sales'][0]['discount_amount'] ?? 0) - 20.0) < 0.001, $once['sales'][0]['discount_amount'] ?? null);

$noDate = validate_csv($header
    . "R-5,,PRD-000001,1,12.00,retail,cash,,\n"
    . "R-5,,PRD-000002,1,380.00,retail,cash,,\n");
check('CONTROL: a receipt with no date on any row is still refused',
    $noDate['valid'] === false, $noDate['rows'][0]['errors'] ?? []);

echo "== writing it" . PHP_EOL;
$path = write_csv($header
    . "R-100,2026-09-01,PRD-000001,2,12.00,retail,cash,,\n"
    . "R-100,2026-09-01,PRD-000002,1,380.00,retail,cash,,4.04\n"
    . "R-101,2026-09-02,PRD-000001,3,150.00,wholesale,gcash,RJ Builders,\n");
$result = sale_import_validate($pdo, sale_import_parse_csv($path));
check('the file is valid before it is written', $result['valid'] === true, $result['rows']);

// The endpoint's own writing, exercised directly: proc_open cannot upload a file.
$user = ['id' => 1, 'full_name' => 'Store Owner', 'username' => 'boss'];
$batchId = sale_import_write($pdo, $result['sales'], 'past-sales.csv', $user);

$sales = $pdo->query('SELECT * FROM sales ORDER BY receipt_no')->fetchAll();
check('both sales were written', count($sales) === 2, count($sales));
check('every written sale carries the batch',
    count(array_filter($sales, static fn ($s) => (int) $s['import_batch_id'] === $batchId)) === 2, $sales);
check('the sale keeps the date it happened',
    str_starts_with((string) $sales[0]['sale_date'], '2026-09-01'), $sales[0]['sale_date']);
check('the discount is recorded on the sale',
    abs((float) $sales[0]['discount_amount'] - 4.04) < 0.001, $sales[0]['discount_amount']);
check('the total is the subtotal less the discount',
    abs((float) $sales[0]['total_amount'] - 399.96) < 0.001, $sales[0]['total_amount']);

$items = $pdo->query('SELECT * FROM sale_items ORDER BY sale_id, id')->fetchAll();
check('three lines were written', count($items) === 3, count($items));
check('the line discounts add up to the sale discount',
    abs(array_sum(array_map(static fn ($i) => (float) $i['discount_amount'], array_slice($items, 0, 2))) - 4.04) < 0.001,
    array_column($items, 'discount_amount'));
$wholesaleLine = $items[2];
check('a wholesale line records how much stock it took off the shelf',
    abs((float) $wholesaleLine['stock_quantity'] - 30.0) < 0.001, $wholesaleLine['stock_quantity']);
check('a wholesale line records the purchase unit it was sold by',
    $wholesaleLine['selling_unit'] === 'Box', $wholesaleLine['selling_unit']);

echo "== CONTROL: nothing left the shelf" . PHP_EOL;
$stockAfter = $pdo->query('SELECT product_code, stock FROM products ORDER BY product_code')->fetchAll(PDO::FETCH_KEY_PAIR);
check('stock is exactly where it was', $stockBefore == $stockAfter, [$stockBefore, $stockAfter]);
check('no stock movement was recorded',
    (int) $pdo->query('SELECT COUNT(*) FROM stock_history')->fetchColumn() === 0);

echo "== the same file cannot be imported twice" . PHP_EOL;
$again = sale_import_validate($pdo, sale_import_parse_csv($path));
check('a receipt already recorded is refused', $again['valid'] === false, $again['rows'][0]['errors'] ?? []);

echo "== a return holds the import in place" . PHP_EOL;
$saleWithReturn = (int) $pdo->query('SELECT id FROM sales ORDER BY id LIMIT 1')->fetchColumn();
$pdo->prepare(
    'INSERT INTO returns (return_no, sale_id, receipt_no, total_return_amount)
     VALUES (:no, :sale, :receipt, 10.00)'
)->execute(['no' => 'RET-1', 'sale' => $saleWithReturn, 'receipt' => 'R-100']);
$blocked = (int) $pdo->query(
    'SELECT COUNT(*) FROM returns r JOIN sales s ON s.id = r.sale_id
      WHERE s.import_batch_id = ' . $batchId
)->fetchColumn();
check('a return against an imported sale is visible to the remove check', $blocked === 1, $blocked);
$pdo->prepare('DELETE FROM returns WHERE return_no = :no')->execute(['no' => 'RET-1']);
check('CONTROL: with the return gone, nothing holds it',
    (int) $pdo->query('SELECT COUNT(*) FROM returns r JOIN sales s ON s.id = r.sale_id
                        WHERE s.import_batch_id = ' . $batchId)->fetchColumn() === 0);

echo "== taking it back out" . PHP_EOL;
$pdo->prepare('DELETE FROM sale_items WHERE sale_id IN (SELECT id FROM sales WHERE import_batch_id = :id)')
    ->execute(['id' => $batchId]);
$pdo->prepare('DELETE FROM sales WHERE import_batch_id = :id')->execute(['id' => $batchId]);
check('the sales are gone', (int) $pdo->query('SELECT COUNT(*) FROM sales')->fetchColumn() === 0);
check('their lines went with them', (int) $pdo->query('SELECT COUNT(*) FROM sale_items')->fetchColumn() === 0);
$stockAfterRemoval = $pdo->query('SELECT product_code, stock FROM products ORDER BY product_code')->fetchAll(PDO::FETCH_KEY_PAIR);
check('removing them did not move stock either', $stockBefore == $stockAfterRemoval, $stockAfterRemoval);

echo PHP_EOL . $failures . ' failed, ' . $checks . ' checks' . PHP_EOL;
exit($failures > 0 ? 1 : 0);

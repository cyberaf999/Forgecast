<?php

declare(strict_types=1);

/**
 * Does the income statement add up, and does it refuse to invent a margin?
 *
 * Built against a throwaway database with sales whose cost is known, sales whose
 * cost is not, a return, and a voided expense - so every rule has something in the
 * data that would break it if the rule were wrong.
 *
 * The check that matters most is the one about uncosted lines. Most of this shop's
 * history arrived as takings without itemisation, so those lines carry a cost of
 * zero; subtracting that would report the whole two years as pure profit. Gross
 * profit has to leave them out, and the report has to say it did.
 *
 *   C:\xampp\php\php.exe scripts\test_financial_report.php
 */

$root = dirname(__DIR__);
$database = 'fc_financial_test';
$mysql = 'C:\xampp\mysql\bin\mysql.exe';
$php = 'C:\xampp\php\php.exe';
$failures = 0;

function check(string $label, bool $ok, $detail = ''): void
{
    global $failures;
    $failures += $ok ? 0 : 1;
    $shown = is_scalar($detail) ? (string) $detail : json_encode($detail);
    echo ($ok ? '  ok   ' : '  FAIL ') . $label . ($ok ? '' : '  -> ' . substr($shown, 0, 220)) . PHP_EOL;
}

function sql_on(string $database, string $statement): void
{
    global $mysql;
    $descriptors = [0 => ['pipe', 'r'], 1 => ['pipe', 'w'], 2 => ['pipe', 'w']];
    $process = proc_open([$mysql, '-u', 'root', '--default-character-set=utf8mb4', $database], $descriptors, $pipes);
    fwrite($pipes[0], $statement);
    fclose($pipes[0]);
    stream_get_contents($pipes[1]);
    $errors = stream_get_contents($pipes[2]);
    fclose($pipes[1]);
    fclose($pipes[2]);
    if (proc_close($process) !== 0) {
        throw new RuntimeException($errors);
    }
}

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

// schema.sql already declares role as enum('manager','cashier'); the rename it used
// to replay here is history now.
sql_on($database, file_get_contents($root . '/database/schema.sql'));

$day = (new DateTimeImmutable('today'))->format('Y-m-d');
$lastMonth = (new DateTimeImmutable('today'))->modify('-2 months')->format('Y-m-d');

sql_on($database, "
INSERT INTO users (id, username, password_hash, role, full_name)
  VALUES (1, 'boss', 'x', 'manager', 'Store Owner');
INSERT INTO products (id, product_code, name, category, purchase_unit, cost_per_purchase_unit,
                      selling_unit, units_per_purchase, cost_per_selling_unit, price, stock, target_stock, supplier)
  VALUES (1, 'PRD-1', 'Nail', 'Fasteners', 'Box', 100, 'Pieces', 10, 6, 10, 100, 200, 'Acme'),
         (2, 'HISTORY', 'Past Sale', 'Imported History', 'Sale', 0, 'Sale', 1, 0, 0, 0, 0, 'Imported');

-- a sale whose cost is known: 100 pieces at 10, costing 6 each
INSERT INTO sales (id, receipt_no, subtotal_amount, discount_amount, total_amount, sale_date)
  VALUES (1, 'R-1', 1000.00, 0.00, 1000.00, '{$day} 09:00:00');
INSERT INTO sale_items (sale_id, product_id, product_code, product_name, quantity, sale_mode,
                        conversion_factor, stock_quantity, selling_price, subtotal, discount_amount,
                        net_subtotal, cost_per_unit_snapshot)
  VALUES (1, 1, 'PRD-1', 'Nail', 100, 'retail', 1, 100, 10.00, 1000.00, 0.00, 1000.00, 6.00);

-- a sale whose cost is not known: the shape the imported history takes
INSERT INTO sales (id, receipt_no, subtotal_amount, discount_amount, total_amount, sale_date)
  VALUES (2, 'IMP-1', 50000.00, 0.00, 50000.00, '{$day} 10:00:00');
INSERT INTO sale_items (sale_id, product_id, product_code, product_name, quantity, sale_mode,
                        conversion_factor, stock_quantity, selling_price, subtotal, discount_amount,
                        net_subtotal, cost_per_unit_snapshot)
  VALUES (2, 2, 'HISTORY', 'Past Sale', 1, 'retail', 1, 1, 50000.00, 50000.00, 0.00, 50000.00, 0.00);

-- a sale outside the month, to prove the period filter bites
INSERT INTO sales (id, receipt_no, subtotal_amount, discount_amount, total_amount, sale_date)
  VALUES (3, 'R-OLD', 777.00, 0.00, 777.00, '{$lastMonth} 09:00:00');
INSERT INTO sale_items (sale_id, product_id, product_code, product_name, quantity, sale_mode,
                        conversion_factor, stock_quantity, selling_price, subtotal, discount_amount,
                        net_subtotal, cost_per_unit_snapshot)
  VALUES (3, 1, 'PRD-1', 'Nail', 77, 'retail', 1, 77, 10.00, 777.00, 0.00, 777.00, 6.00);

-- ten of the costed pieces came back
INSERT INTO returns (id, return_no, sale_id, receipt_no, total_return_amount, created_at)
  VALUES (1, 'RET-1', 1, 'R-1', 100.00, '{$day} 14:00:00');
INSERT INTO return_items (return_id, sale_item_id, product_id, product_code, product_name,
                          quantity, sale_mode, conversion_factor, stock_quantity, selling_price, subtotal)
  VALUES (1, 1, 1, 'PRD-1', 'Nail', 10, 'retail', 1, 10, 10.00, 100.00);

INSERT INTO expenses (expense_date, category, description, amount, payment_method, payee, created_by)
  VALUES ('{$day}', 'Utilities', 'Electricity', 400.00, 'cash', 'Meralco', 1),
         ('{$day}', 'Rent', 'Stall rent', 1000.00, 'cash', 'Landlord', 1);
-- and one the shop decided had not happened
INSERT INTO expenses (expense_date, category, description, amount, payment_method, payee, created_by, deleted_at, deleted_by)
  VALUES ('{$day}', 'Supplies', 'Voided entry', 9999.00, 'cash', 'Nobody', 1, NOW(), 1);
");

$runnerPath = sys_get_temp_dir() . '/fc_financial_runner.php';
file_put_contents($runnerPath, str_replace('__ROOT__', var_export($root, true), <<<'PHP'
<?php
putenv('FORGECAST_DB_NAME=' . $argv[1]);
putenv('FORGECAST_DB_USER=root');
putenv('FORGECAST_DB_PASS=');
putenv('FORGECAST_DB_HOST=127.0.0.1');
$_GET = ['period' => $argv[2]];
$_SERVER['REQUEST_METHOD'] = 'GET';
$_SERVER['SCRIPT_NAME'] = '/api/reports/financial.php';
require __ROOT__ . '/api/bootstrap.php';
$_SESSION['user'] = db()->query(
    "SELECT id, username, role, full_name, email, contact_number, must_change_password,
            session_version, mfa_enabled, mfa_method FROM users WHERE role = 'manager' LIMIT 1"
)->fetch();
require __ROOT__ . '/api/reports/financial.php';
PHP));

function report(string $period): array
{
    global $php, $runnerPath, $database;
    $process = proc_open([$php, $runnerPath, $database, $period],
        [1 => ['pipe', 'w'], 2 => ['pipe', 'w']], $pipes);
    $out = stream_get_contents($pipes[1]);
    $err = stream_get_contents($pipes[2]);
    fclose($pipes[1]);
    fclose($pipes[2]);
    proc_close($process);
    $decoded = json_decode($out, true);
    if (!is_array($decoded)) {
        throw new RuntimeException('no JSON: ' . substr($out . $err, 0, 400));
    }
    return $decoded;
}

$month = report('month');
$revenue = $month['revenue'];
$coverage = $month['cost_coverage'];
$profit = $month['profit'];

echo '== what came in' . PHP_EOL;
check('gross sales is the month\'s lines, not every line ever',
    $revenue['gross_sales'] === '51000.00', $revenue['gross_sales']);
check('the return is taken off', $revenue['returns'] === '100.00', $revenue['returns']);
check('net sales is what is left', $revenue['net_sales'] === '50900.00', $revenue['net_sales']);

echo '== what the shop can and cannot cost' . PHP_EOL;
// 1000 sold - 100 returned = 900 costed; the 50,000 line has no cost at all
check('revenue with a recorded cost is separated',
    $coverage['costed_revenue'] === '900.00', $coverage['costed_revenue']);
check('revenue without one is separated too',
    $coverage['uncosted_revenue'] === '50000.00', $coverage['uncosted_revenue']);
check('the two add back to net sales',
    abs((float) $coverage['costed_revenue'] + (float) $coverage['uncosted_revenue']
        - (float) $revenue['net_sales']) < 0.005,
    $coverage);
check('it counts the lines it could not cost',
    $coverage['uncosted_lines'] === 1 && $coverage['lines'] === 2, $coverage);
check('and says the picture is incomplete', $coverage['complete'] === false, $coverage);
check('the share is reported, not left to be worked out',
    abs($coverage['uncosted_share'] - (50000 / 50900)) < 0.001, $coverage['uncosted_share']);

echo '== what it cost' . PHP_EOL;
// 100 pieces at 6 = 600, less 10 returned at 6 = 60
check('cost of goods follows the return back out',
    $profit['cost_of_goods'] === '540.00', $profit['cost_of_goods']);
check('gross profit is 900 - 540, not 50,900 - 540',
    $profit['gross_profit'] === '360.00', $profit['gross_profit']);
check('the margin is of the costed revenue',
    abs($profit['gross_margin'] - (360 / 900)) < 0.001, $profit['gross_margin']);
check('it says what the figures cover',
    str_contains($profit['basis'], 'only the sales with a recorded cost'), $profit['basis']);

echo '== what was spent' . PHP_EOL;
check('a voided expense is not spending', $profit['expenses'] === '1400.00', $profit['expenses']);
check('expenses are broken down by category',
    count($month['expenses']['by_category']) === 2, $month['expenses']['by_category']);
check('net income is gross profit less expenses',
    $profit['net_income'] === '-1040.00', $profit['net_income']);

echo '== CONTROL: the uncosted revenue never reaches the profit' . PHP_EOL;
// The failure this whole report is shaped around: if the 50,000 line were treated
// as costing nothing, gross profit would be 50,360 instead of 360.
check('a 50,000 sale with no cost adds nothing to gross profit',
    (float) $profit['gross_profit'] < 1000, $profit['gross_profit']);
check('and nothing to net income', (float) $profit['net_income'] < 1000, $profit['net_income']);

echo '== the period is honoured' . PHP_EOL;
$all = report('all');
check('a wider period picks up the older sale',
    $all['revenue']['gross_sales'] === '51777.00', $all['revenue']['gross_sales']);
check('CONTROL: and the month did not',
    $revenue['gross_sales'] === '51000.00', $revenue['gross_sales']);
check('every month with trade is listed', count($all['monthly']) === 2, $all['monthly']);

@unlink($runnerPath);
echo PHP_EOL . $failures . ' failed' . PHP_EOL;
exit($failures > 0 ? 1 : 0);

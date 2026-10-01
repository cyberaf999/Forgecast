<?php

declare(strict_types=1);

/**
 * Would a fresh install come up with the database this shop actually runs?
 *
 * schema.sql is what a new machine builds from; the files in database/migrations are
 * for installs that already exist. The two have to agree, and nothing enforced that.
 * On 2026-10-01 they did not: the purchase-order close columns had been added to
 * schema.sql when that feature landed, but the sales import's sale_imports table and
 * sales.import_batch_id never were. The import worked on the machine it was written
 * on and would have failed on any other - which is how this is deployed for a demo.
 *
 * No parsing of migrations here, because migrations drop and rename things and a
 * parser would argue about history. A database is built from schema.sql alone and
 * compared, structure only, against the live one. Every difference is schema.sql
 * falling behind, or something applied by hand to the live database and never
 * written down. Both are worth knowing.
 *
 *   C:\xampp\php\php.exe scripts\test_schema_install.php
 */

$root = dirname(__DIR__);
$mysql = 'C:\xampp\mysql\bin\mysql.exe';
$scratch = 'fc_schema_install';
$failures = 0;

function check(string $label, bool $ok, string $detail = ''): void
{
    global $failures;
    $failures += $ok ? 0 : 1;
    echo ($ok ? '  ok   ' : '  FAIL ') . $label . ($ok ? '' : '  -> ' . substr($detail, 0, 400)) . PHP_EOL;
}

function mysql_run(string $database, string $sql): array
{
    global $mysql;
    $command = [$mysql, '-u', 'root', '-N', '-B'];
    if ($database !== '') {
        $command[] = $database;
    }
    $command[] = '-e';
    $command[] = $sql;
    $process = proc_open($command, [1 => ['pipe', 'w'], 2 => ['pipe', 'w']], $pipes);
    $out = stream_get_contents($pipes[1]);
    $err = stream_get_contents($pipes[2]);
    fclose($pipes[1]);
    fclose($pipes[2]);
    $code = proc_close($process);
    return [$code, trim($out), trim($err)];
}

require $root . '/api/bootstrap.php';
$live = (string) db()->query('SELECT DATABASE()')->fetchColumn();

echo "== a database built from schema.sql alone" . PHP_EOL;
mysql_run('', "DROP DATABASE IF EXISTS `$scratch`");
mysql_run('', "CREATE DATABASE `$scratch` CHARACTER SET utf8mb4 COLLATE utf8mb4_general_ci");

$load = shell_exec(sprintf('"%s" -u root %s < "%s" 2>&1', $mysql, $scratch, $root . '/database/schema.sql'));
check('schema.sql loads without error', trim((string) $load) === '', (string) $load);

[, $count] = mysql_run($scratch, "SELECT COUNT(*) FROM information_schema.TABLES WHERE TABLE_SCHEMA = '$scratch'");
check('it creates tables', (int) $count > 0, $count);
echo "  ($count tables; live database `$live`)" . PHP_EOL;

// --- what the two disagree about ---------------------------------------------
$columnsQuery = static fn (string $schema): string => "
    SELECT CONCAT(TABLE_NAME, '.', COLUMN_NAME, ' ', COLUMN_TYPE, ' ',
                  IS_NULLABLE, ' ', IFNULL(COLUMN_DEFAULT, '~'))
    FROM information_schema.COLUMNS WHERE TABLE_SCHEMA = '$schema'
    ORDER BY TABLE_NAME, COLUMN_NAME";

[, $freshColumns] = mysql_run($scratch, $columnsQuery($scratch));
[, $liveColumns] = mysql_run($live, $columnsQuery($live));
$fresh = array_filter(explode("\n", $freshColumns));
$current = array_filter(explode("\n", $liveColumns));

$missing = array_diff($current, $fresh);
$extra = array_diff($fresh, $current);

echo PHP_EOL . '== every column the running shop has' . PHP_EOL;
check('schema.sql is not missing any of them', $missing === [],
    count($missing) . ' missing: ' . implode(' | ', array_slice($missing, 0, 6)));
check('and does not carry ones the shop does not have', $extra === [],
    count($extra) . ' extra: ' . implode(' | ', array_slice($extra, 0, 6)));

$tablesQuery = static fn (string $schema): string =>
    "SELECT TABLE_NAME FROM information_schema.TABLES WHERE TABLE_SCHEMA = '$schema' ORDER BY TABLE_NAME";
[, $freshTables] = mysql_run($scratch, $tablesQuery($scratch));
[, $liveTables] = mysql_run($live, $tablesQuery($live));
$missingTables = array_diff(array_filter(explode("\n", $liveTables)), array_filter(explode("\n", $freshTables)));
check('no table is missing', $missingTables === [], implode(', ', $missingTables));

$indexQuery = static fn (string $schema): string => "
    SELECT CONCAT(TABLE_NAME, '.', INDEX_NAME, '.', SEQ_IN_INDEX, '=', COLUMN_NAME)
    FROM information_schema.STATISTICS WHERE TABLE_SCHEMA = '$schema'
    ORDER BY TABLE_NAME, INDEX_NAME, SEQ_IN_INDEX";
[, $freshIndexes] = mysql_run($scratch, $indexQuery($scratch));
[, $liveIndexes] = mysql_run($live, $indexQuery($live));
$missingIndexes = array_diff(array_filter(explode("\n", $liveIndexes)), array_filter(explode("\n", $freshIndexes)));
check('no index is missing', $missingIndexes === [],
    count($missingIndexes) . ': ' . implode(' | ', array_slice($missingIndexes, 0, 6)));

// --- the feature that was actually broken -------------------------------------
echo PHP_EOL . '== the sales import, on a machine that has never seen a migration' . PHP_EOL;
[, $saleImports] = mysql_run($scratch,
    "SELECT COUNT(*) FROM information_schema.TABLES WHERE TABLE_SCHEMA='$scratch' AND TABLE_NAME='sale_imports'");
check('sale_imports is there', (int) $saleImports === 1, $saleImports);

[, $batchColumn] = mysql_run($scratch,
    "SELECT COUNT(*) FROM information_schema.COLUMNS WHERE TABLE_SCHEMA='$scratch'
       AND TABLE_NAME='sales' AND COLUMN_NAME='import_batch_id'");
check('so is sales.import_batch_id', (int) $batchColumn === 1, $batchColumn);

[, $batchKey] = mysql_run($scratch,
    "SELECT COUNT(*) FROM information_schema.TABLE_CONSTRAINTS WHERE TABLE_SCHEMA='$scratch'
       AND CONSTRAINT_NAME='fk_sales_import_batch'");
check('and the batch a sale belongs to is enforced', (int) $batchKey === 1, $batchKey);

// A batch can be written and a sale hung off it, which is all the importer does.
[$code, , $err] = mysql_run($scratch, "
    INSERT INTO users (username, password_hash, role, full_name) VALUES ('t', 'x', 'manager', 'T');
    INSERT INTO sale_imports (filename, sale_count, item_count, total_amount, imported_by_name)
      VALUES ('f.csv', 1, 1, 10.00, 'T');
    INSERT INTO sales (receipt_no, cashier_id, total_amount, import_batch_id)
      VALUES ('FCR-1', 1, 10.00, LAST_INSERT_ID());");
check('a batch and a sale belonging to it can be written', $code === 0, $err);

[, $orphan] = mysql_run($scratch, "SELECT COUNT(*) FROM sales s JOIN sale_imports i ON i.id = s.import_batch_id");
check('and they join back up', (int) $orphan === 1, $orphan);

echo PHP_EOL . '== CONTROL: the check can see a gap' . PHP_EOL;
mysql_run($scratch, 'ALTER TABLE `sales` DROP FOREIGN KEY `fk_sales_import_batch`, DROP COLUMN `import_batch_id`');
[, $gone] = mysql_run($scratch,
    "SELECT COUNT(*) FROM information_schema.COLUMNS WHERE TABLE_SCHEMA='$scratch'
       AND TABLE_NAME='sales' AND COLUMN_NAME='import_batch_id'");
check('CONTROL: dropping the column makes it absent', (int) $gone === 0, $gone);
[, $afterColumns] = mysql_run($scratch, $columnsQuery($scratch));
$afterMissing = array_diff($current, array_filter(explode("\n", $afterColumns)));
check('CONTROL: and the comparison reports it missing', $afterMissing !== [],
    implode(' | ', array_slice($afterMissing, 0, 3)));

mysql_run('', "DROP DATABASE IF EXISTS `$scratch`");
echo PHP_EOL . $failures . ' failed' . PHP_EOL;
exit($failures > 0 ? 1 : 0);

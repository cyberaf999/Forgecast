<?php

declare(strict_types=1);

/**
 * When the books stop months ago, what window does the chart answer with?
 *
 * The dashboard lays actual days and forecast days end to end on one evenly spaced
 * axis. That is only honest while the forecast begins the day after the actuals
 * stop. It did not: "Month" showed the last thirty calendar days - all zeros, the
 * shop having recorded nothing since March - while the model stood on the last day
 * with a sale and projected from there. The axis read Sep 29 then Mar 16, drawing a
 * six-month gap as one step.
 *
 * A preset range means "the last N days", not those exact dates, so an empty one now
 * slides back to end on the last day with a sale - which is also the day the model
 * stands on, so the two series meet.
 *
 * The control is the range that does contain sales. This shop's books run to
 * 2026-03-15, so "year" still covers them: it must not move. If it does, the slide
 * is not a repair for an empty window, it is just a rule that fires every time.
 *
 * A custom range is an explicit request for those dates and is never moved.
 *
 *   C:\xampp\php\php.exe scripts\test_forecast_window.php
 */

$root = dirname(__DIR__);
$php = 'C:\xampp\php\php.exe';
$failures = 0;

function check(string $label, bool $ok, string $detail = ''): void
{
    global $failures;
    $failures += $ok ? 0 : 1;
    echo ($ok ? '  ok   ' : '  FAIL ') . $label . ($ok ? '' : '  -> ' . substr($detail, 0, 220)) . PHP_EOL;
}

$runner = <<<'PHP'
<?php
$_GET = ['period' => $argv[1], 'forecast_days' => $argv[2], 'anchor' => $argv[3] ?? 'today'];
if (isset($argv[4])) { $_GET['start_date'] = $argv[4]; $_GET['end_date'] = $argv[5]; }
$_SERVER['REQUEST_METHOD'] = 'GET';
$_SERVER['SCRIPT_NAME'] = '/api/dashboard/sales_forecast.php';
require __ROOT__ . '/api/bootstrap.php';
$_SESSION['user'] = db()->query(
    "SELECT id, username, role, full_name, email, contact_number, must_change_password,
            session_version, mfa_enabled, mfa_method
       FROM users WHERE role = 'manager' LIMIT 1"
)->fetch();
require __ROOT__ . '/api/dashboard/sales_forecast.php';
PHP;

$runnerPath = sys_get_temp_dir() . '/fc_forecast_window_runner.php';
file_put_contents($runnerPath, str_replace('__ROOT__', var_export($root, true), $runner));

function ask(array $arguments): array
{
    global $php, $runnerPath;
    $command = array_merge([$php, $runnerPath], $arguments);
    $process = proc_open($command, [1 => ['pipe', 'w'], 2 => ['pipe', 'w']], $pipes);
    $out = stream_get_contents($pipes[1]);
    $err = stream_get_contents($pipes[2]);
    fclose($pipes[1]);
    fclose($pipes[2]);
    proc_close($process);
    $decoded = json_decode($out, true);
    if (!is_array($decoded)) {
        throw new RuntimeException('no JSON back: ' . substr($out . $err, 0, 300));
    }
    return $decoded;
}

require $root . '/api/bootstrap.php';
$lastSale = (string) db()->query('SELECT MAX(DATE(sale_date)) FROM sales')->fetchColumn();
$today = (new DateTimeImmutable('today'))->format('Y-m-d');

echo '== the books' . PHP_EOL;
check('there are sales to reason about', $lastSale !== '', $lastSale);
echo "  (last recorded sale {$lastSale}; today {$today})" . PHP_EOL;

$staleByMonths = $lastSale !== ''
    && (new DateTimeImmutable($lastSale)) < (new DateTimeImmutable('today'))->modify('-31 days');

echo PHP_EOL . '== the window answers with the days it was asked for' . PHP_EOL;
$month = ask(['month', '1']);
$range = $month['range'] ?? [];
check('it does not wander off on its own',
    ($range['shifted'] ?? null) === false, json_encode($range));
check('it ends today', ($range['end_date'] ?? '') === $today, (string) ($range['end_date'] ?? ''));
check('and it reports the last day that did have a sale',
    ($month['last_sale_date'] ?? null) === $lastSale, json_encode($month['last_sale_date'] ?? null));

if ($staleByMonths) {
    $empty = true;
    foreach ($month['actual'] ?? [] as $day) {
        if ((float) ($day['sales'] ?? 0) > 0) { $empty = false; break; }
    }
    check('the asked-for window really is empty, which is what the screen offers from', $empty);
}

echo PHP_EOL . '== and slides only when asked' . PHP_EOL;
if (!$staleByMonths) {
    echo '  (skipped: the last month contains sales, so there is nowhere else to go)' . PHP_EOL;
} else {
    $moved = ask(['month', '1', 'last_sale']);
    $movedRange = $moved['range'] ?? [];
    check('the window says it moved', ($movedRange['shifted'] ?? null) === true, json_encode($movedRange));
    check('it ends on the last day with a sale',
        ($movedRange['end_date'] ?? '') === $lastSale, (string) ($movedRange['end_date'] ?? ''));
    check('it still covers thirty days',
        count($moved['actual'] ?? []) === 30, (string) count($moved['actual'] ?? []));
    check('and it still reports what was asked for',
        ($movedRange['requested_end_date'] ?? '') === $today,
        (string) ($movedRange['requested_end_date'] ?? ''));
    check('asking for it does not make it a historical range',
        ($moved['forecast_status'] ?? '') !== 'historical_range',
        (string) ($moved['forecast_status'] ?? ''));

    if (($moved['forecast_status'] ?? '') === 'ready') {
        $actual = $moved['actual'] ?? [];
        $lastActual = (string) ($actual[count($actual) - 1]['date'] ?? '');
        $firstForecast = (string) ($moved['forecast'][0]['date'] ?? '');
        $dayAfter = (new DateTimeImmutable($lastActual))->modify('+1 day')->format('Y-m-d');

        check('the forecast begins the day after the chart ends',
            $firstForecast === $dayAfter, "{$lastActual} -> {$firstForecast}");
        check('which is the day the model stands on',
            ($moved['forecast_from'] ?? '') === $lastActual, (string) ($moved['forecast_from'] ?? ''));
        check('and it says it is not standing on today',
            ($moved['forecast_is_current'] ?? null) === false,
            json_encode($moved['forecast_is_current'] ?? null));

        $hasSales = false;
        foreach ($actual as $day) {
            if ((float) ($day['sales'] ?? 0) > 0) { $hasSales = true; break; }
        }
        check('the window it moved to actually holds sales', $hasSales);
    } else {
        echo '  (forecast not ready: ' . (string) ($moved['forecast_status'] ?? '?') . ')' . PHP_EOL;
    }
}

echo PHP_EOL . '== CONTROL: a custom range is never moved, even when asked' . PHP_EOL;
$from = (new DateTimeImmutable('today'))->modify('-6 days')->format('Y-m-d');
$custom = ask(['custom', '1', 'last_sale', $from, $today]);
$customRange = $custom['range'] ?? [];
check('CONTROL: it keeps the dates it was given',
    ($customRange['shifted'] ?? null) === false
    && ($customRange['start_date'] ?? '') === $from
    && ($customRange['end_date'] ?? '') === $today,
    json_encode($customRange));
check('CONTROL: even with nothing in them',
    count($custom['actual'] ?? []) === 7, (string) count($custom['actual'] ?? []));

@unlink($runnerPath);
echo PHP_EOL . $failures . ' failed' . PHP_EOL;
exit($failures > 0 ? 1 : 0);

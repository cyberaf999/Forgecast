<?php

declare(strict_types=1);

/**
 * Does the range filter decide how far ahead the forecast goes?
 *
 * Two controls that both meant "how many days" let a week of history sit under a
 * month of projection, and gave a second way to say "thirty days" when Month already
 * said it. The range says how far; the remaining control says only whether to
 * project at all.
 *
 * Each case runs in its own process: the endpoint answers with json_response, which
 * exits, so one process cannot ask twice.
 *
 *   C:\xampp\php\php.exe scripts\test_forecast_range.php
 */

$root = dirname(__DIR__);
$php = 'C:\xampp\php\php.exe';
$failures = 0;

function check(string $label, bool $ok, string $detail = ''): void
{
    global $failures;
    $failures += $ok ? 0 : 1;
    echo ($ok ? '  ok   ' : '  FAIL ') . $label . ($ok ? '' : '  -> ' . substr($detail, 0, 200)) . PHP_EOL;
}

$runner = <<<'PHP'
<?php
$_GET = ['period' => $argv[1], 'forecast_days' => $argv[2]];
if (isset($argv[3])) { $_GET['start_date'] = $argv[3]; $_GET['end_date'] = $argv[4]; }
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

$runnerPath = sys_get_temp_dir() . '/fc_forecast_range_runner.php';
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

echo '== the range decides how far ahead' . PHP_EOL;
foreach ([['week', 7], ['month', 30]] as [$period, $expected]) {
    $result = ask([$period, '1']);
    check(
        "{$period} shows {$expected} days of history and projects {$expected}",
        count($result['actual']) === $expected
            && count($result['forecast'] ?? []) === $expected
            && ($result['forecast_horizon_days'] ?? null) === $expected,
        json_encode([count($result['actual']), count($result['forecast'] ?? []), $result['forecast_horizon_days'] ?? null])
    );
}

echo '== a year ahead is not a forecast' . PHP_EOL;
$year = ask(['year', '1']);
check(
    'a year of history still projects only the ceiling',
    count($year['actual']) === 365 && count($year['forecast'] ?? []) === 30,
    json_encode([count($year['actual']), count($year['forecast'] ?? [])])
);

echo '== the remaining control only says whether to project' . PHP_EOL;
$off = ask(['week', '0']);
check('off projects nothing', ($off['forecast'] ?? []) === [] && ($off['forecast_horizon_days'] ?? null) === 0,
    json_encode([$off['forecast_status'] ?? null, $off['forecast_horizon_days'] ?? null]));
check('and says so rather than pretending to be ready',
    ($off['forecast_status'] ?? '') === 'off', (string) ($off['forecast_status'] ?? ''));

// CONTROL: the old contract let this differ. If a number ever drives the horizon
// again, these two stop agreeing and this check is why.
echo '== CONTROL: the number sent no longer sets the horizon' . PHP_EOL;
$seven = ask(['month', '7']);
check('asking month with a 7 still projects a month',
    ($seven['forecast_horizon_days'] ?? null) === 30, json_encode($seven['forecast_horizon_days'] ?? null));

echo '== a custom range follows its own span' . PHP_EOL;
// Dates relative to today, not written down. Fixed ones drifted past the end of the
// books and the case started failing on a calendar change rather than a code change.
$customEnd = (new DateTimeImmutable('today'))->format('Y-m-d');
$customStart = (new DateTimeImmutable('today'))->modify('-6 days')->format('Y-m-d');
$custom = ask(['custom', '1', $customStart, $customEnd]);
check('seven custom days project seven',
    count($custom['actual']) === 7 && count($custom['forecast'] ?? []) === 7,
    json_encode([count($custom['actual']), count($custom['forecast'] ?? [])]));

@unlink($runnerPath);
echo PHP_EOL . $failures . ' failed' . PHP_EOL;
exit($failures > 0 ? 1 : 0);

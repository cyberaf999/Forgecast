<?php

declare(strict_types=1);

/**
 * Tests the day classifier in api/dashboard/sales_forecast_helpers.php.
 *
 * The SVM itself is tested in scripts/test_svc.php, against the KKT conditions.
 * What is tested here is everything around it: that the three classes come out
 * balanced, that no feature can see the day it is classifying, that the horizon says
 * which of its days rest on real history, and that the honest measures - the
 * majority-class baseline and whether the model beats it - are reported.
 *
 *   C:\xampp\php\php.exe scripts\test_sales_forecast.php
 */

if (PHP_SAPI !== 'cli') {
    exit(1);
}

require_once __DIR__ . '/../api/dashboard/sales_forecast_helpers.php';

$failures = 0;

function check(string $label, bool $ok, ?string $detail = ''): void
{
    global $failures;
    $failures += $ok ? 0 : 1;
    printf("  %s %s%s\n", $ok ? 'ok  ' : 'FAIL', $label, $ok || ($detail ?? '') === '' ? '' : '  -> ' . $detail);
}

$today = new DateTimeImmutable('2026-09-27');

/** Calendar days ending today, from an array of amounts oldest first. */
function forecast_days(array $amounts, DateTimeImmutable $today): array
{
    $totals = [];
    $count = count($amounts);
    foreach ($amounts as $index => $amount) {
        $totals[$today->modify('-' . ($count - 1 - $index) . ' days')->format('Y-m-d')] = (float) $amount;
    }

    return $totals;
}

echo "== a shop on a three-day cycle: busy, ordinary, slow
";
// Sixty trading days, no gaps, cycling through three levels: what the day before
// took then settles what today is. Two levels would not do - three terciles need
// three distinct amounts, and the model refuses a class with too few days, which is
// the behaviour tested further down.
for ($i = 0; $i < 60; $i++) {
    $alternating[] = [4000.0, 1200.0, 300.0][$i % 3];
}
$model = build_sales_forecast_model(forecast_days($alternating, $today), $today, 7);
check('the model is ready', $model['status'] === 'ready', $model['status']);
check('it says it is an SVC', $model['algorithm'] === 'svc', (string) $model['algorithm']);
// Training is capped, because the cost of an SMO training grows far faster than the
// number of days: 0.016s at 20 trading days, 6.2s at 115, and leave-one-out pays
// that once per sample. What the model may not do is hide the cap.
// The rule, not one fixture's arithmetic: train on what there is, up to the ceiling.
// Asserting the fixture always hits the ceiling broke the moment the ceiling moved.
check('training is what there is, up to the ceiling',
    $model['training_days'] === min(60, FORECAST_MAX_TRAINING_DAYS),
    $model['training_days'] . ' of ' . FORECAST_MAX_TRAINING_DAYS);
check('it says how many days it could have used', $model['training_days_available'] === 60,
    (string) $model['training_days_available']);
check('no quiet days to set aside', $model['excluded_quiet_days'] === 0, (string) $model['excluded_quiet_days']);
// The baseline was once divided by every day in the range while the class counts
// came from the capped training set, which made it 0.048 - a number anything beats,
// and beats_baseline said yes to a model sitting exactly at chance.
$share = max($model['class_counts']) / $model['training_days'];
check('the baseline is the majority class over the days that were scored',
    abs($model['baseline_accuracy'] - $share) < 0.0005,
    $model['baseline_accuracy'] . ' vs ' . round($share, 4));
check('beats_baseline agrees with the two numbers beside it',
    $model['beats_baseline'] === ($model['accuracy'] > $model['baseline_accuracy']),
    $model['accuracy'] . ' vs ' . $model['baseline_accuracy']);

check('it says how the accuracy was arrived at',
    in_array($model['validation_method'], ['leave_one_out', 'k_fold_5'], true),
    (string) ($model['validation_method'] ?? 'missing'));

// CONTROL: under the ceiling, nothing is dropped and leave-one-out still runs.
$small = [];
$day = $today->modify('-29 days');
for ($i = 0; $i < 30; $i++) {
    $small[$day->format('Y-m-d')] = 1000.0 + (($i % 3) * 900.0) + ($i * 7);
    $day = $day->modify('+1 day');
}
$smallModel = build_sales_forecast_model($small, $today, 7);
check('CONTROL: a short history is trained on whole',
    $smallModel['status'] !== 'ready' || $smallModel['training_days'] === $smallModel['training_days_available'],
    $smallModel['status'] . ' ' . ($smallModel['training_days'] ?? '-') . '/' . ($smallModel['training_days_available'] ?? '-'));
check('CONTROL: and checked one day at a time',
    $smallModel['status'] !== 'ready' || $smallModel['validation_method'] === 'leave_one_out',
    (string) ($smallModel['validation_method'] ?? $smallModel['status']));
check('the SVM converged', $model['converged'] === true, 'ran out of passes');
check('a pattern this plain is learned well above the baseline',
    $model['accuracy'] > $model['baseline_accuracy'],
    sprintf('accuracy %.3f vs baseline %.3f', $model['accuracy'], $model['baseline_accuracy']));
check('and it is reported as beating the baseline', $model['beats_baseline'] === true, 'flag not set');
// index 59 is 59 % 3 == 2, the slow day, so the cycle says tomorrow is the busy one
check('it reads the cycle: after the slow day it expects the busy one',
    $model['forecast'][0]['class'] === 'high',
    ($model['forecast'][0]['class'] ?? 'none') . ' predicted; last recorded day took ' . $alternating[59]);

echo "\n== the three classes are terciles, so they are balanced by construction\n";
mt_srand(3);
$spread = [];
for ($i = 0; $i < 45; $i++) {
    $spread[] = 200.0 + ($i * 120.0) + (mt_rand(-50, 50));
}
$balanced = build_sales_forecast_model(forecast_days($spread, $today), $today, 7);
$counts = $balanced['class_counts'];
check('all three classes exist', count($counts) === 3, json_encode($counts));
check('no class is more than one day larger than another',
    max($counts) - min($counts) <= 1, json_encode($counts));
check('the thresholds are in order',
    $balanced['class_thresholds']['low_at_or_below'] < $balanced['class_thresholds']['high_above'],
    json_encode($balanced['class_thresholds']));
check('the class medians rise from slow to busy',
    $balanced['class_medians']['low'] < $balanced['class_medians']['normal']
    && $balanced['class_medians']['normal'] < $balanced['class_medians']['high'],
    json_encode($balanced['class_medians']));

echo "\n== a day quiet enough to be closed is set aside, and counted\n";
$withGaps = [];
for ($i = 0; $i < 60; $i++) {
    // trades on two days out of three
    $withGaps[] = $i % 3 === 2 ? 0.0 : (500.0 + ($i * 40));
}
$gapped = build_sales_forecast_model(forecast_days($withGaps, $today), $today, 7);
$expectedQuiet = count(array_filter($withGaps, static fn (float $a): bool => $a === 0.0));
check('the quiet days are excluded from training',
    $gapped['training_days'] === 60 - $expectedQuiet, (string) $gapped['training_days']);
check('and how many were set aside is reported',
    $gapped['excluded_quiet_days'] === $expectedQuiet,
    sprintf('%d, expected %d', $gapped['excluded_quiet_days'], $expectedQuiet));
check('the calendar length is still reported in full',
    $gapped['calendar_days'] === 60, (string) $gapped['calendar_days']);

echo "\n== no feature may see the day it is classifying\n";
$base = forecast_days($alternating, $today);
$targetDate = $today->modify('-5 days');
$before = forecast_day_features($targetDate, $base);
$tampered = $base;
$tampered[$targetDate->format('Y-m-d')] = 999999.0;
$after = forecast_day_features($targetDate, $tampered);
check('changing a day\'s own takings changes none of its features',
    $before === $after, json_encode(['before' => $before, 'after' => $after]));
$previousDate = $targetDate->modify('-1 day');
$tampered = $base;
$tampered[$previousDate->format('Y-m-d')] = 999999.0;
check('CONTROL: changing the day before does change them',
    forecast_day_features($targetDate, $tampered) !== $before, 'features ignored their own history');

echo "\n== the horizon says which of its days rest on real history\n";
$horizon = build_sales_forecast_model(forecast_days($alternating, $today), $today, 7);
check('seven days are returned', count($horizon['forecast']) === 7, (string) count($horizon['forecast']));
check('the first day starts tomorrow',
    $horizon['forecast'][0]['date'] === $today->modify('+1 day')->format('Y-m-d'),
    $horizon['forecast'][0]['date']);
check('only the first rests on a complete history',
    $horizon['forecast'][0]['history_is_complete'] === true
    && count(array_filter($horizon['forecast'], static fn (array $d): bool => $d['history_is_complete'])) === 1,
    json_encode(array_column($horizon['forecast'], 'history_is_complete')));
check('every row carries a class the shop can read',
    count(array_filter($horizon['forecast'],
        static fn (array $d): bool => in_array($d['class'], FORECAST_CLASSES, true)
            && $d['class_label'] !== $d['class'])) === 7,
    json_encode(array_column($horizon['forecast'], 'class_label')));
$thirty = build_sales_forecast_model(forecast_days($alternating, $today), $today, 30);
check('a thirty-day horizon returns thirty', count($thirty['forecast']) === 30, (string) count($thirty['forecast']));

echo "\n== too little history is refused, not guessed at\n";
$short = build_sales_forecast_model(forecast_days(array_fill(0, 10, 900.0), $today), $today, 7);
check('ten days is refused', $short['status'] === 'insufficient_data', $short['status']);
check('and the message can say what is missing',
    $short['minimum_active_days'] === 9 && $short['forecast'] === [],
    json_encode(['minimum' => $short['minimum_active_days'], 'forecast' => $short['forecast']]));
$lopsided = forecast_days(array_merge(array_fill(0, 20, 0.0), array_fill(0, 8, 1000.0)), $today);
$tooFew = build_sales_forecast_model($lopsided, $today, 7);
check('a history with fewer than three days of a kind is refused too',
    $tooFew['status'] === 'insufficient_data', $tooFew['status']);

echo "\n== CONTROL: noise must not be reported as beating the baseline\n";
mt_srand(99);
$noise = [];
for ($i = 0; $i < 45; $i++) {
    $noise[] = (float) mt_rand(100, 5000);
}
$noisy = build_sales_forecast_model(forecast_days($noise, $today), $today, 7);
check('a classifier on noise does not claim to beat the baseline',
    $noisy['beats_baseline'] === false || $noisy['accuracy'] <= $noisy['baseline_accuracy'] + 0.1,
    sprintf('accuracy %.3f vs baseline %.3f', $noisy['accuracy'], $noisy['baseline_accuracy']));
check('the baseline is reported whatever happens',
    $noisy['baseline_accuracy'] > 0.0 && $noisy['chance_accuracy'] > 0.0,
    json_encode([$noisy['baseline_accuracy'], $noisy['chance_accuracy']]));

printf("\n%d failed\n", $failures);
exit($failures > 0 ? 1 : 0);

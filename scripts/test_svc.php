<?php

declare(strict_types=1);

/**
 * Tests that api/dashboard/svc.php really solves the SVM problem, rather than
 * merely producing plausible-looking numbers.
 *
 * There is no scikit-learn here to compare against, and comparing to another
 * library would in any case only show that two implementations agree on their own
 * defaults. What is checked instead is the definition: the Karush-Kuhn-Tucker
 * conditions, which a vector of multipliers satisfies if and only if it is the
 * optimum of the dual, plus cases whose answer can be worked out by hand.
 *
 *   C:\xampp\php\php.exe scripts\test_svc.php
 */

require_once __DIR__ . '/../api/dashboard/svc.php';

$failures = 0;

function check(string $label, bool $ok, string $detail = ''): void
{
    global $failures;
    $failures += $ok ? 0 : 1;
    printf("  %s %s%s\n", $ok ? 'ok  ' : 'FAIL', $label, $ok || $detail === '' ? '' : '  -> ' . $detail);
}

function near(float $actual, float $expected, float $tolerance = 0.001): bool
{
    return abs($actual - $expected) <= $tolerance;
}

echo "== two points, one per class: the answer is on paper\n";
// x = -1 and x = +1 with labels -1 and +1. The maximum-margin boundary is x = 0,
// the margin is 1, and w = 1. In the dual, w = sum a_i y_i x_i = 2a so a = 1/2 for
// both points, which is under C = 1, and b = 0.
$model = svc_train_binary([[-1.0], [1.0]], [-1, 1], 1.0, 'linear', 1.0);
check('both multipliers are 1/2', near($model['alphas'][0], 0.5) && near($model['alphas'][1], 0.5),
    json_encode($model['alphas']));
check('the bias is zero', near($model['bias'], 0.0), (string) $model['bias']);
check('the boundary is at the midpoint', near(svc_decision_value($model, [0.0]), 0.0),
    (string) svc_decision_value($model, [0.0]));
check('each point sits exactly on its margin',
    near(svc_decision_value($model, [-1.0]), -1.0) && near(svc_decision_value($model, [1.0]), 1.0),
    json_encode([svc_decision_value($model, [-1.0]), svc_decision_value($model, [1.0])]));

echo "\n== the KKT conditions, which define the solution\n";
mt_srand(20260928);
$rows = [];
$labels = [];
for ($i = 0; $i < 40; $i++) {
    $class = $i % 2 === 0 ? 1 : -1;
    // two clouds that overlap a little, so some multipliers land at the bound C
    $rows[] = [
        ($class * 1.1) + (mt_rand(-100, 100) / 100),
        ($class * 0.8) + (mt_rand(-100, 100) / 100),
    ];
    $labels[] = $class;
}

foreach ([['linear', 1.0], ['rbf', 1.0], ['linear', 0.1], ['rbf', 10.0]] as [$kernel, $C]) {
    $trained = svc_train_binary($rows, $labels, $C, $kernel);
    $report = svc_optimality_report($trained, $C);
    check(sprintf('%s kernel, C=%s: sum a_i y_i is zero', $kernel, $C),
        $report['equality'] <= 1.0e-6, sprintf('%.3e', $report['equality']));
    check(sprintf('%s kernel, C=%s: every a_i stays in [0, C]', $kernel, $C),
        $report['box'] <= 1.0e-9, sprintf('%.3e', $report['box']));
    check(sprintf('%s kernel, C=%s: no KKT condition broken past tolerance', $kernel, $C),
        $report['kkt'] <= 0.01, sprintf('%.4f', $report['kkt']));
    check(sprintf('%s kernel, C=%s: training stopped on its own', $kernel, $C),
        $trained['converged'] === true, 'ran out of passes at ' . $trained['passes']);
}

echo "\n== C is the cost of a violation, and behaves like one\n";
$loose = svc_train_binary($rows, $labels, 0.05, 'linear');
$tight = svc_train_binary($rows, $labels, 5.0, 'linear');
$sum = static fn (array $model): float => array_sum($model['alphas']);
check('a small C holds every multiplier down', max($loose['alphas']) <= 0.05 + 1.0e-9,
    (string) max($loose['alphas']));
check('a large C lets them grow', max($tight['alphas']) > max($loose['alphas']),
    sprintf('%.4f vs %.4f', max($tight['alphas']), max($loose['alphas'])));
check('a small C keeps more points involved',
    count(array_filter($loose['alphas'], static fn (float $a): bool => $a > 1.0e-8))
    >= count(array_filter($tight['alphas'], static fn (float $a): bool => $a > 1.0e-8)),
    sprintf('%d vs %d',
        count(array_filter($loose['alphas'], static fn (float $a): bool => $a > 1.0e-8)),
        count(array_filter($tight['alphas'], static fn (float $a): bool => $a > 1.0e-8))));

echo "\n== only support vectors matter: dropping the rest changes nothing\n";
$full = svc_train_binary($rows, $labels, 1.0, 'linear');
$supportRows = [];
$supportLabels = [];
foreach ($full['alphas'] as $index => $alpha) {
    if ($alpha > 1.0e-8) {
        $supportRows[] = $rows[$index];
        $supportLabels[] = $labels[$index];
    }
}
check('some points are support vectors, not all of them',
    count($supportRows) > 0 && count($supportRows) < count($rows),
    sprintf('%d of %d', count($supportRows), count($rows)));
$reduced = svc_train_binary($supportRows, $supportLabels, 1.0, 'linear');
$agree = 0;
foreach ($rows as $row) {
    $a = svc_decision_value($full, $row) >= 0 ? 1 : -1;
    $b = svc_decision_value($reduced, $row) >= 0 ? 1 : -1;
    $agree += $a === $b ? 1 : 0;
}
check('training on the support vectors alone gives the same boundary',
    $agree === count($rows), sprintf('%d of %d rows agree', $agree, count($rows)));

echo "\n== standardising is what stops one column drowning another\n";
// the second column is in pesos, the first counts days; untouched, an RBF kernel
// would see only the pesos
$mixed = [[1.0, 20000.0], [2.0, 21000.0], [1.0, 1000.0], [2.0, 900.0]];
$scaledOut = svc_standardise($mixed);
foreach ([0, 1] as $column) {
    $values = array_column($scaledOut['rows'], $column);
    $mean = array_sum($values) / count($values);
    $variance = 0.0;
    foreach ($values as $value) {
        $variance += ($value - $mean) ** 2;
    }
    check(sprintf('column %d has mean 0 and deviation 1 after scaling', $column),
        near($mean, 0.0) && near(sqrt($variance / count($values)), 1.0),
        sprintf('mean %.4f, sd %.4f', $mean, sqrt($variance / count($values))));
}
$constant = svc_standardise([[5.0, 1.0], [5.0, 2.0]]);
check('a column that never varies is not divided by nothing',
    $constant['rows'][0][0] === 0.0 && $constant['rows'][1][0] === 0.0,
    json_encode($constant['rows']));

echo "\n== a problem no straight line can separate: this is what RBF is for\n";
// the XOR arrangement: (-1,-1) and (1,1) in one class, (-1,1) and (1,-1) in the
// other. No linear boundary can do it; an RBF one can.
$xor = [[-1.0, -1.0], [1.0, 1.0], [-1.0, 1.0], [1.0, -1.0]];
$xorLabels = ['same', 'same', 'different', 'different'];
$linearModel = svc_train($xor, $xorLabels, 10.0, 'linear');
$rbfModel = svc_train($xor, $xorLabels, 10.0, 'rbf', 1.0);
$score = static function (array $model) use ($xor, $xorLabels): int {
    $right = 0;
    foreach ($xor as $index => $row) {
        $right += svc_predict($model, $row)['label'] === $xorLabels[$index] ? 1 : 0;
    }
    return $right;
};
check('a linear kernel cannot separate XOR', $score($linearModel) < 4, (string) $score($linearModel));
check('an RBF kernel separates it', $score($rbfModel) === 4, (string) $score($rbfModel));

echo "\n== three classes, and the leave-one-out measure\n";
mt_srand(11);
$threeRows = [];
$threeLabels = [];
foreach (['low' => [0.0, 0.0], 'normal' => [3.0, 3.0], 'high' => [6.0, 0.0]] as $class => $centre) {
    for ($i = 0; $i < 12; $i++) {
        $threeRows[] = [$centre[0] + (mt_rand(-40, 40) / 100), $centre[1] + (mt_rand(-40, 40) / 100)];
        $threeLabels[] = $class;
    }
}
$three = svc_train($threeRows, $threeLabels, 1.0, 'rbf');
check('one binary model per class', count($three['models']) === 3, (string) count($three['models']));
$right = 0;
foreach ($threeRows as $index => $row) {
    $right += svc_predict($three, $row)['label'] === $threeLabels[$index] ? 1 : 0;
}
check('well-separated classes are learned', $right === count($threeRows),
    sprintf('%d of %d', $right, count($threeRows)));

$cv = svc_leave_one_out($threeRows, $threeLabels, 1.0, 'rbf');
check('leave-one-out is near perfect on separable classes', $cv['accuracy'] >= 0.95,
    sprintf('%.3f', $cv['accuracy']));
check('it held out every row', $cv['total'] === count($threeRows), (string) $cv['total']);
check('the confusion matrix adds up to the rows it judged',
    array_sum(array_map('array_sum', $cv['confusion'])) === $cv['total'],
    (string) array_sum(array_map('array_sum', $cv['confusion'])));

echo "\n== CONTROL: noise must not score well, or the measure means nothing\n";
mt_srand(7);
$noiseRows = [];
$noiseLabels = [];
$names = ['low', 'normal', 'high'];
for ($i = 0; $i < 36; $i++) {
    $noiseRows[] = [mt_rand(-100, 100) / 100, mt_rand(-100, 100) / 100];
    $noiseLabels[] = $names[$i % 3];
}
$noise = svc_leave_one_out($noiseRows, $noiseLabels, 1.0, 'rbf');
check('labels with no signal score near chance, not high',
    $noise['accuracy'] < 0.6, sprintf('%.3f', $noise['accuracy']));
check('and the same data fits perfectly when it is not held out',
    (static function () use ($noiseRows, $noiseLabels): bool {
        $model = svc_train($noiseRows, $noiseLabels, 100.0, 'rbf', 5.0);
        $right = 0;
        foreach ($noiseRows as $index => $row) {
            $right += svc_predict($model, $row)['label'] === $noiseLabels[$index] ? 1 : 0;
        }
        return $right >= count($noiseRows) - 2;
    })(),
    'memorising noise should be possible; that is why held-out scoring is used');

printf("\n%d failed\n", $failures);
exit($failures > 0 ? 1 : 0);

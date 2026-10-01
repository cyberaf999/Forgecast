<?php

declare(strict_types=1);

/**
 * Support Vector Classification, in PHP.
 *
 * There is no machine-learning library here and no package manager on the shop's
 * server, so this is the algorithm itself: a soft-margin SVM trained with SMO
 * (Sequential Minimal Optimization, Platt 1998), a linear or RBF kernel, and
 * one-vs-rest voting for more than two classes.
 *
 * Why SMO rather than a general quadratic-programming solver: the SVM dual has one
 * equality constraint and box constraints, so the smallest sub-problem that can be
 * solved while staying feasible is a pair of multipliers, and that pair has a
 * closed-form answer. No matrix library is needed, which is the whole reason this
 * can live in a project whose deployment is a copied folder.
 *
 * What is solved (the dual):
 *
 *   maximise    sum a_i - 1/2 sum_i sum_j a_i a_j y_i y_j K(x_i, x_j)
 *   subject to  0 <= a_i <= C           (box)
 *               sum_i a_i y_i = 0       (equality)
 *
 * and the decision function is  f(z) = sum_i a_i y_i K(x_i, z) + b .
 *
 * Features are standardised before training. An SVM measures distance, so a column
 * in pesos would otherwise drown a column counting days, and the RBF kernel in
 * particular would see nothing else.
 */

const SVC_TOLERANCE = 0.001;
const SVC_MAX_PASSES = 200;

/**
 * Column means and standard deviations, and the rows rewritten in those terms.
 * A column that never varies is left at zero rather than dividing by nothing.
 *
 * @param array<int, array<int, float>> $rows
 * @return array{rows: array<int, array<int, float>>, means: array<int, float>, deviations: array<int, float>}
 */
function svc_standardise(array $rows): array
{
    $rows = array_values($rows);
    $count = count($rows);
    if ($count === 0) {
        return ['rows' => [], 'means' => [], 'deviations' => []];
    }

    $width = count($rows[0]);
    $means = [];
    $deviations = [];

    for ($column = 0; $column < $width; $column++) {
        $values = array_map(static fn (array $row): float => (float) $row[$column], $rows);
        $mean = array_sum($values) / $count;
        $variance = 0.0;
        foreach ($values as $value) {
            $variance += ($value - $mean) ** 2;
        }
        $deviation = sqrt($variance / $count);
        $means[$column] = $mean;
        $deviations[$column] = $deviation > 1.0e-12 ? $deviation : 0.0;
    }

    foreach ($rows as $index => $row) {
        $rows[$index] = svc_apply_standardisation($row, $means, $deviations);
    }

    return ['rows' => $rows, 'means' => $means, 'deviations' => $deviations];
}

/**
 * @param array<int, float> $row
 * @param array<int, float> $means
 * @param array<int, float> $deviations
 * @return array<int, float>
 */
function svc_apply_standardisation(array $row, array $means, array $deviations): array
{
    $scaled = [];
    foreach ($means as $column => $mean) {
        $value = (float) ($row[$column] ?? 0.0);
        $deviation = (float) ($deviations[$column] ?? 0.0);
        $scaled[$column] = $deviation > 0.0 ? ($value - $mean) / $deviation : 0.0;
    }

    return $scaled;
}

/**
 * @param array<int, float> $a
 * @param array<int, float> $b
 */
function svc_kernel(string $kernel, array $a, array $b, float $gamma): float
{
    if ($kernel === 'rbf') {
        $squared = 0.0;
        foreach ($a as $index => $value) {
            $difference = $value - (float) ($b[$index] ?? 0.0);
            $squared += $difference * $difference;
        }

        return exp(-$gamma * $squared);
    }

    $dot = 0.0;
    foreach ($a as $index => $value) {
        $dot += $value * (float) ($b[$index] ?? 0.0);
    }

    return $dot;
}

/**
 * scikit-learn's 'scale': 1 / (features * variance). On standardised columns the
 * variance is 1, so this is 1 / features - but it is computed rather than assumed,
 * because a constant column is left unscaled above.
 *
 * @param array<int, array<int, float>> $rows
 */
function svc_default_gamma(array $rows): float
{
    if ($rows === []) {
        return 1.0;
    }

    $width = max(1, count($rows[0]));
    $total = 0;
    $sum = 0.0;
    $sumSquares = 0.0;
    foreach ($rows as $row) {
        foreach ($row as $value) {
            $sum += (float) $value;
            $sumSquares += (float) $value ** 2;
            $total++;
        }
    }

    $variance = $total > 0 ? ($sumSquares / $total) - (($sum / $total) ** 2) : 0.0;
    $scale = $width * max($variance, 1.0e-12);

    return $scale > 0.0 ? 1.0 / $scale : 1.0;
}

/**
 * Trains one binary classifier. Labels are +1 and -1.
 *
 * SMO in outline: while any multiplier breaks the KKT conditions by more than the
 * tolerance, pick that one, pick a partner, and move the pair to the exact optimum
 * of the two-variable sub-problem while keeping sum a_i y_i unchanged. The partner
 * is chosen for the largest error difference, which is the step most likely to make
 * progress; if that partner cannot move, the others are tried in turn before
 * giving up on this multiplier.
 *
 * @param array<int, array<int, float>> $rows  standardised
 * @param array<int, int> $labels              +1 or -1
 * @return array{alphas: array<int, float>, bias: float, rows: array, labels: array, kernel: string, gamma: float, passes: int, converged: bool}
 */
function svc_train_binary(
    array $rows,
    array $labels,
    float $C = 1.0,
    string $kernel = 'rbf',
    ?float $gamma = null,
    float $tolerance = SVC_TOLERANCE,
    int $maxPasses = SVC_MAX_PASSES
): array {
    $rows = array_values($rows);
    $labels = array_values($labels);
    $count = count($rows);
    $gamma ??= svc_default_gamma($rows);

    $alphas = array_fill(0, $count, 0.0);
    $bias = 0.0;

    // the whole gram matrix: these problems are tens of rows, so caching it is
    // cheaper than recomputing a kernel inside every iteration
    $gram = [];
    for ($i = 0; $i < $count; $i++) {
        for ($j = $i; $j < $count; $j++) {
            $value = svc_kernel($kernel, $rows[$i], $rows[$j], $gamma);
            $gram[$i][$j] = $value;
            $gram[$j][$i] = $value;
        }
    }

    $decision = static function (int $i) use (&$alphas, &$bias, $labels, $gram, $count): float {
        $sum = $bias;
        for ($k = 0; $k < $count; $k++) {
            if ($alphas[$k] !== 0.0) {
                $sum += $alphas[$k] * $labels[$k] * $gram[$k][$i];
            }
        }

        return $sum;
    };

    $passes = 0;
    $examineAll = true;
    $changed = 0;
    $converged = false;

    // SMO stops when a pass over *every* multiplier changes nothing. Stopping after
    // a quiet pass over the non-bound ones alone is not enough: a multiplier sitting
    // at 0 or at C is never looked at by that pass, and one of those can still break
    // a KKT condition - which is exactly what a linear kernel with a small C does,
    // because it drives most multipliers to a bound.
    while (($changed > 0 || $examineAll) && $passes < $maxPasses) {
        $changed = 0;
        $passes++;

        for ($i = 0; $i < $count; $i++) {
            // non-bound multipliers are where the solution actually moves; the
            // sweep over all of them is only needed to confirm optimality
            if (!$examineAll && ($alphas[$i] <= 0.0 || $alphas[$i] >= $C)) {
                continue;
            }

            $errorI = $decision($i) - $labels[$i];
            $slack = $labels[$i] * $errorI;

            $violates = ($slack < -$tolerance && $alphas[$i] < $C)
                || ($slack > $tolerance && $alphas[$i] > 0.0);
            if (!$violates) {
                continue;
            }

            // the partner with the largest error gap first, then everyone else
            $errors = [];
            for ($j = 0; $j < $count; $j++) {
                if ($j !== $i) {
                    $errors[$j] = abs($errorI - ($decision($j) - $labels[$j]));
                }
            }
            arsort($errors);

            foreach (array_keys($errors) as $j) {
                if (svc_step($i, $j, $alphas, $bias, $labels, $gram, $C, $errorI, $decision, $tolerance)) {
                    $changed++;
                    break;
                }
            }
        }

        if ($examineAll) {
            $examineAll = false;
            // a full pass that moved nothing is the optimum
            $converged = $converged || $changed === 0;
        } elseif ($changed === 0) {
            // the non-bound multipliers have settled; confirm against all of them
            $examineAll = true;
        }
    }

    return [
        'alphas' => $alphas,
        'bias' => $bias,
        'rows' => $rows,
        'labels' => $labels,
        'kernel' => $kernel,
        'gamma' => $gamma,
        'passes' => $passes,
        'converged' => $converged,
    ];
}

/**
 * Moves one pair to the optimum of its two-variable sub-problem. Returns false when
 * the pair cannot move, which is the caller's signal to try another partner.
 *
 * @param array<int, float> $alphas
 * @param array<int, int> $labels
 * @param array<int, array<int, float>> $gram
 */
function svc_step(
    int $i,
    int $j,
    array &$alphas,
    float &$bias,
    array $labels,
    array $gram,
    float $C,
    float $errorI,
    callable $decision,
    float $tolerance
): bool {
    $errorJ = $decision($j) - $labels[$j];
    $oldI = $alphas[$i];
    $oldJ = $alphas[$j];

    // the equality constraint fixes a_i y_i + a_j y_j, so the pair moves along a
    // line; these are where that line leaves the box
    if ($labels[$i] !== $labels[$j]) {
        $low = max(0.0, $oldJ - $oldI);
        $high = min($C, $C + $oldJ - $oldI);
    } else {
        $low = max(0.0, $oldI + $oldJ - $C);
        $high = min($C, $oldI + $oldJ);
    }

    if ($high - $low < 1.0e-12) {
        return false;
    }

    // curvature of the sub-problem along that line
    $eta = $gram[$i][$i] + $gram[$j][$j] - (2 * $gram[$i][$j]);
    if ($eta <= 1.0e-12) {
        return false;
    }

    $newJ = $oldJ + (($labels[$j] * ($errorI - $errorJ)) / $eta);
    $newJ = min($high, max($low, $newJ));
    if (abs($newJ - $oldJ) < 1.0e-8) {
        return false;
    }

    $newI = $oldI + ($labels[$i] * $labels[$j] * ($oldJ - $newJ));
    $alphas[$i] = $newI;
    $alphas[$j] = $newJ;

    // b is set so the KKT conditions hold exactly for whichever of the pair is now
    // non-bound; if both are at a bound, the midpoint of the two candidates is the
    // standard choice
    $biasI = $bias - $errorI - ($labels[$i] * ($newI - $oldI) * $gram[$i][$i])
        - ($labels[$j] * ($newJ - $oldJ) * $gram[$i][$j]);
    $biasJ = $bias - $errorJ - ($labels[$i] * ($newI - $oldI) * $gram[$i][$j])
        - ($labels[$j] * ($newJ - $oldJ) * $gram[$j][$j]);

    if ($newI > 0.0 && $newI < $C) {
        $bias = $biasI;
    } elseif ($newJ > 0.0 && $newJ < $C) {
        $bias = $biasJ;
    } else {
        $bias = ($biasI + $biasJ) / 2.0;
    }

    return true;
}

/**
 * f(z) for one binary model, on a row that is already standardised.
 *
 * @param array<int, float> $row
 */
function svc_decision_value(array $model, array $row): float
{
    $sum = $model['bias'];
    foreach ($model['alphas'] as $index => $alpha) {
        if ($alpha === 0.0) {
            continue;
        }
        $sum += $alpha * $model['labels'][$index]
            * svc_kernel($model['kernel'], $model['rows'][$index], $row, $model['gamma']);
    }

    return $sum;
}

/**
 * One binary model per class, each trained to separate its class from the rest.
 * A prediction is the class whose model is most confident, which for one-vs-rest is
 * the largest decision value.
 *
 * @param array<int, array<int, float>> $rows   unstandardised
 * @param array<int, string> $labels
 * @return array{classes: array<int, string>, models: array<string, array>, means: array, deviations: array, C: float, kernel: string, gamma: float, converged: bool}
 */
function svc_train(array $rows, array $labels, float $C = 1.0, string $kernel = 'rbf', ?float $gamma = null): array
{
    $scaled = svc_standardise($rows);
    $classes = array_values(array_unique(array_values($labels)));
    sort($classes);

    $gamma ??= svc_default_gamma($scaled['rows']);
    $models = [];
    $converged = true;

    foreach ($classes as $class) {
        $binary = array_map(
            static fn (string $label): int => $label === $class ? 1 : -1,
            array_values($labels)
        );

        // a class that is every row, or none of them, has nothing to separate
        if (count(array_unique($binary)) < 2) {
            continue;
        }

        $model = svc_train_binary($scaled['rows'], $binary, $C, $kernel, $gamma);
        $converged = $converged && $model['converged'];
        $models[$class] = $model;
    }

    return [
        'classes' => $classes,
        'models' => $models,
        'means' => $scaled['means'],
        'deviations' => $scaled['deviations'],
        'C' => $C,
        'kernel' => $kernel,
        'gamma' => $gamma,
        'converged' => $converged,
    ];
}

/**
 * @param array<int, float> $row  unstandardised
 * @return array{label: string, scores: array<string, float>}
 */
function svc_predict(array $model, array $row): array
{
    $scaled = svc_apply_standardisation($row, $model['means'], $model['deviations']);

    $scores = [];
    foreach ($model['models'] as $class => $binary) {
        $scores[$class] = svc_decision_value($binary, $scaled);
    }

    if ($scores === []) {
        return ['label' => (string) ($model['classes'][0] ?? ''), 'scores' => []];
    }

    $best = array_keys($scores, max($scores), true)[0];

    return ['label' => (string) $best, 'scores' => $scores];
}

/**
 * Leave-one-out cross-validation: train on every row but one, predict that one,
 * repeat. With a few dozen rows a held-out split would be a handful of days and
 * would say more about which days landed in it than about the model, so this is the
 * honest measure at this size. It costs one training run per row.
 *
 * @param array<int, array<int, float>> $rows
 * @param array<int, string> $labels
 * @return array{accuracy: float, correct: int, total: int, per_class: array<string, array{support: int, correct: int, predicted: int}>, confusion: array<string, array<string, int>>}
 */
function svc_leave_one_out(array $rows, array $labels, float $C = 1.0, string $kernel = 'rbf', ?float $gamma = null): array
{
    $rows = array_values($rows);
    $labels = array_values($labels);
    $total = count($rows);
    $classes = array_values(array_unique($labels));
    sort($classes);

    $perClass = [];
    $confusion = [];
    foreach ($classes as $class) {
        $perClass[$class] = ['support' => 0, 'correct' => 0, 'predicted' => 0];
        foreach ($classes as $other) {
            $confusion[$class][$other] = 0;
        }
    }

    $correct = 0;
    for ($held = 0; $held < $total; $held++) {
        $trainRows = $rows;
        $trainLabels = $labels;
        array_splice($trainRows, $held, 1);
        array_splice($trainLabels, $held, 1);

        // a fold that lost the only example of a class cannot be asked about it
        if (count(array_unique($trainLabels)) < 2) {
            continue;
        }

        $model = svc_train($trainRows, $trainLabels, $C, $kernel, $gamma);
        $predicted = svc_predict($model, $rows[$held])['label'];
        $actual = $labels[$held];

        $perClass[$actual]['support']++;
        if (isset($perClass[$predicted])) {
            $perClass[$predicted]['predicted']++;
        }
        if (isset($confusion[$actual][$predicted])) {
            $confusion[$actual][$predicted]++;
        }
        if ($predicted === $actual) {
            $correct++;
            $perClass[$actual]['correct']++;
        }
    }

    return [
        'accuracy' => $total > 0 ? $correct / $total : 0.0,
        'correct' => $correct,
        'total' => $total,
        'per_class' => $perClass,
        'confusion' => $confusion,
    ];
}

/**
 * The same honest estimate as leave-one-out, for a price that does not grow with
 * the sample count.
 *
 * Leave-one-out trains once per sample. On this shop's own history that is twelve
 * minutes at 115 trading days, because a single training already costs six seconds
 * there. Five folds cost five trainings whatever the sample count.
 *
 * Folds are cut round-robin over the rows in order rather than at random: the
 * result has to be the same every time it runs, or two page loads disagree about
 * how accurate the model is and neither can be trusted.
 *
 * Every row is predicted exactly once, by a model that never saw it, so the counts
 * mean what the leave-one-out counts mean and the two can be read side by side.
 *
 * @return array{accuracy: float, correct: int, total: int, per_class: array, confusion: array}
 */
function svc_k_fold(array $rows, array $labels, int $folds = 5, float $C = 1.0,
                    string $kernel = 'rbf', ?float $gamma = null): array
{
    $rows = array_values($rows);
    $labels = array_values($labels);
    $total = count($rows);
    $folds = max(2, min($folds, $total));

    $classes = array_values(array_unique($labels));
    sort($classes);
    $perClass = [];
    $confusion = [];
    foreach ($classes as $class) {
        $perClass[$class] = ['support' => 0, 'correct' => 0, 'predicted' => 0];
        foreach ($classes as $other) {
            $confusion[$class][$other] = 0;
        }
    }

    $correct = 0;
    $scored = 0;
    for ($fold = 0; $fold < $folds; $fold++) {
        $trainRows = [];
        $trainLabels = [];
        $testIndexes = [];
        for ($i = 0; $i < $total; $i++) {
            if ($i % $folds === $fold) {
                $testIndexes[] = $i;
            } else {
                $trainRows[] = $rows[$i];
                $trainLabels[] = $labels[$i];
            }
        }

        // a fold that took every example of a class with it cannot be asked about it
        if ($testIndexes === [] || count(array_unique($trainLabels)) < 2) {
            continue;
        }

        $model = svc_train($trainRows, $trainLabels, $C, $kernel, $gamma);
        foreach ($testIndexes as $index) {
            $predicted = svc_predict($model, $rows[$index])['label'];
            $actual = $labels[$index];
            $scored++;

            $perClass[$actual]['support']++;
            if (isset($perClass[$predicted])) {
                $perClass[$predicted]['predicted']++;
            }
            if (isset($confusion[$actual][$predicted])) {
                $confusion[$actual][$predicted]++;
            }
            if ($predicted === $actual) {
                $correct++;
                $perClass[$actual]['correct']++;
            }
        }
    }

    return [
        'accuracy' => $scored > 0 ? $correct / $scored : 0.0,
        'correct' => $correct,
        'total' => $scored,
        'per_class' => $perClass,
        'confusion' => $confusion,
    ];
}

/**
 * How badly the trained model breaks the conditions that define the solution.
 * Every number here should be at or below the training tolerance; they are returned
 * rather than asserted so a caller, or a test, can check them.
 *
 * @return array{equality: float, box: float, kkt: float}
 */
function svc_optimality_report(array $binaryModel, float $C, float $tolerance = SVC_TOLERANCE): array
{
    $alphas = $binaryModel['alphas'];
    $labels = $binaryModel['labels'];
    $rows = $binaryModel['rows'];

    $equality = 0.0;
    $box = 0.0;
    foreach ($alphas as $index => $alpha) {
        $equality += $alpha * $labels[$index];
        $box = max($box, max(-$alpha, $alpha - $C));
    }

    $kkt = 0.0;
    foreach ($rows as $index => $row) {
        $margin = $labels[$index] * svc_decision_value($binaryModel, $row);
        $alpha = $alphas[$index];

        // a_i = 0 wants margin >= 1; a_i = C wants margin <= 1; in between, == 1
        if ($alpha <= $tolerance) {
            $kkt = max($kkt, 1.0 - $margin);
        } elseif ($alpha >= $C - $tolerance) {
            $kkt = max($kkt, $margin - 1.0);
        } else {
            $kkt = max($kkt, abs($margin - 1.0));
        }
    }

    return ['equality' => abs($equality), 'box' => max(0.0, $box), 'kkt' => max(0.0, $kkt)];
}

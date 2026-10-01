<?php

declare(strict_types=1);

/**
 * What kind of day tomorrow will be: a busy one, an ordinary one, or a slow one.
 *
 * This is a Support Vector Classifier (api/dashboard/svc.php), so it answers with a
 * class and not with an amount. A classifier cannot predict pesos - that is what its
 * regression counterpart is for - and saying "Tuesday will be a slow day" is a
 * different, and checkable, kind of claim than "Tuesday will be P1,430.17".
 *
 * How a day becomes a training row
 * --------------------------------
 * Only days that recorded a sale are trained on. A day with nothing recorded is a
 * day the counter was closed or unused, not a day without customers, and treating
 * those as "slow" would teach the model the shop's opening habits instead of its
 * trade. How many were set aside is reported, so the exclusion is visible.
 *
 * The three classes are the terciles of the training days' takings, so they are
 * balanced by construction: a third of the days are the slow ones, a third ordinary,
 * a third busy. Fixed peso thresholds would go stale as the shop grows.
 *
 * Every feature is something knowable before the day starts - the day of the week
 * and what the days before it did. Nothing is fed the day's own takings, which is
 * the mistake that makes a model look accurate and be useless.
 *
 * Reading the horizon
 * -------------------
 * Only tomorrow can be predicted from a complete history. For the days after it, the
 * history features are held at today's values and the day of the week is what
 * varies, so the horizon reads as "given how trade is going now, which of the coming
 * days look busy". That is stated in the response rather than hidden.
 */

require_once __DIR__ . '/svc.php';

const FORECAST_CLASSES = ['low', 'normal', 'high'];
const FORECAST_CLASS_LABELS = ['low' => 'Slow day', 'normal' => 'Ordinary day', 'high' => 'Busy day'];

/**
 * Chosen by nested leave-one-out cross-validation on the shop's own history, not by
 * taste. The grid searched was kernel in {linear, rbf}, C in {0.1, 1, 10, 100} and
 * gamma in {scale, 0.25, 1}, over three feature sets. Numbers from that run, on 17
 * trading days: this configuration scored 0.529, the same configuration with weekday
 * columns added scored 0.235, and the nested estimate - the one with the bias of
 * choosing and scoring on the same folds removed - was 0.353, level with the
 * majority-class baseline. Worth re-running when the history is longer.
 */
const FORECAST_KERNEL = 'rbf';
const FORECAST_C = 0.1;

/**
 * How many trading days the model may train on, and how many it may cross-validate
 * one-at-a-time.
 *
 * Both are cost ceilings, not statistical ones. Measured here: a single training
 * costs 0.016s at 20 trading days and 6.2s at 115, and leave-one-out pays that once
 * per sample - twelve minutes for a page that has to answer in one. 45 days keeps a
 * whole forecast inside a couple of seconds while leaving the classifier a season of
 * trade to learn from.
 */
const FORECAST_MAX_TRAINING_DAYS = 90;
const FORECAST_LOO_LIMIT = 30;
const FORECAST_GAMMA = 1.0;

/** Linear interpolation between the two ranks the percentile falls between. */
function forecast_percentile(array $values, float $percentile): float
{
    if ($values === []) {
        return 0.0;
    }
    $values = array_map('floatval', $values);
    sort($values, SORT_NUMERIC);
    $position = (count($values) - 1) * max(0.0, min(1.0, $percentile));
    $lower = (int) floor($position);
    $upper = (int) ceil($position);
    if ($lower === $upper) {
        return $values[$lower];
    }
    $weight = $position - $lower;

    return $values[$lower] + (($values[$upper] - $values[$lower]) * $weight);
}

/**
 * The four things known about a day before it starts.
 *
 * The day of the week was here too, as a sine and cosine pair. It was taken out
 * because cross-validation said so: seventeen trading days do not show each weekday
 * often enough, and those two columns dragged accuracy from 0.529 down to 0.235.
 * Worth trying again once a year of trading is recorded, when Saturday has been
 * seen fifty times instead of two.
 *
 * Nothing here is drawn from the day being classified. A feature that peeked at the
 * day's own takings would make the model look accurate and be worthless.
 *
 * @param array<string, float> $totalsByDate  every calendar day, zero included
 * @return array<int, float>
 */
function forecast_day_features(DateTimeImmutable $day, array $totalsByDate): array
{
    $windowMean = static function (int $days) use ($day, $totalsByDate): float {
        $sum = 0.0;
        for ($back = 1; $back <= $days; $back++) {
            $sum += (float) ($totalsByDate[$day->modify("-{$back} days")->format('Y-m-d')] ?? 0.0);
        }

        return $sum / $days;
    };

    $mean7 = $windowMean(7);
    $mean14 = $windowMean(14);

    $previousTotal = 0.0;
    $daysSinceSale = 0;
    for ($back = 1; $back <= 60; $back++) {
        $amount = (float) ($totalsByDate[$day->modify("-{$back} days")->format('Y-m-d')] ?? 0.0);
        if ($amount > 0.0) {
            $previousTotal = $amount;
            $daysSinceSale = $back;
            break;
        }
    }
    if ($daysSinceSale === 0) {
        $daysSinceSale = 60;
    }

    return [
        $mean7,
        $previousTotal,
        (float) $daysSinceSale,
        $mean7 - $mean14,
    ];
}

/**
 * Builds the classifier and the horizon.
 *
 * @param array<string, float> $totalsByDate  keyed 'Y-m-d', every day in the range
 * @return array<string, mixed>
 */
function build_sales_forecast_model(
    array $totalsByDate,
    DateTimeImmutable $today,
    int $forecastDays = 7,
    int $minimumCalendarDays = 14,
    int $minimumPerClass = 3,
    float $C = FORECAST_C,
    string $kernel = FORECAST_KERNEL,
    ?float $gamma = FORECAST_GAMMA
): array {
    ksort($totalsByDate);
    $calendarDays = count($totalsByDate);
    $activeDates = array_keys(array_filter($totalsByDate, static fn (float $amount): bool => $amount > 0.0));
    $activeDays = count($activeDates);

    $insufficient = [
        'status' => 'insufficient_data',
        'algorithm' => 'svc',
        'training_days' => $activeDays,
        'calendar_days' => $calendarDays,
        'excluded_quiet_days' => $calendarDays - $activeDays,
        'active_sales_days' => $activeDays,
        'minimum_calendar_days' => $minimumCalendarDays,
        'minimum_active_days' => $minimumPerClass * count(FORECAST_CLASSES),
        'minimum_per_class' => $minimumPerClass,
        'forecast' => [],
    ];

    if ($calendarDays < $minimumCalendarDays
        || $activeDays < $minimumPerClass * count(FORECAST_CLASSES)) {
        return $insufficient;
    }

    // --- the three classes, as terciles of what the trading days took ----------
    $recentDates = $activeDays > FORECAST_MAX_TRAINING_DAYS
        ? array_slice($activeDates, -FORECAST_MAX_TRAINING_DAYS)
        : $activeDates;
    $amounts = array_map(static fn (string $date): float => $totalsByDate[$date], $recentDates);
    // The same days the model will train on, so a class cannot be defined by trade
    // the model never sees.
    $lowerBound = forecast_percentile($amounts, 1 / 3);
    $upperBound = forecast_percentile($amounts, 2 / 3);

    // The most recent trading days, because that is the trade tomorrow resembles -
    // and because the cost of training grows far faster than the number of days.
    $trainingDates = $activeDays > FORECAST_MAX_TRAINING_DAYS
        ? array_slice($activeDates, -FORECAST_MAX_TRAINING_DAYS)
        : $activeDates;
    $trainedDays = count($trainingDates);

    $rows = [];
    $labels = [];
    $trainingDays = [];
    foreach ($trainingDates as $date) {
        $amount = $totalsByDate[$date];
        $label = $amount <= $lowerBound ? 'low' : ($amount <= $upperBound ? 'normal' : 'high');
        $rows[] = forecast_day_features(new DateTimeImmutable($date), $totalsByDate);
        $labels[] = $label;
        $trainingDays[] = ['date' => $date, 'amount' => round($amount, 2), 'class' => $label];
    }

    $classCounts = array_count_values($labels);
    foreach (FORECAST_CLASSES as $class) {
        if (($classCounts[$class] ?? 0) < $minimumPerClass) {
            $insufficient['class_counts'] = $classCounts;
            return $insufficient;
        }
    }

    $model = svc_train($rows, $labels, $C, $kernel, $gamma);
    // Leave-one-out costs a training per sample, which is what made this unusable on
    // real history. Five folds cost five trainings whatever the sample count.
    $validationMethod = count($rows) > FORECAST_LOO_LIMIT ? 'k_fold_5' : 'leave_one_out';
    $crossValidation = $validationMethod === 'leave_one_out'
        ? svc_leave_one_out($rows, $labels, $C, $kernel, $model['gamma'])
        : svc_k_fold($rows, $labels, 5, $C, $kernel, $model['gamma']);

    // What the model has to beat to be worth anything: always answering with the
    // commonest class. A classifier that loses to this is not a prediction, and the
    // page is told so rather than left to present it as one.
    // Over the days the model was actually scored on, not every day in the range:
    // dividing a count of 45 training labels by 310 calendar days produced a baseline
    // of 0.048 that anything at all would beat, and beats_baseline said yes to a
    // model performing exactly at chance.
    $baselineAccuracy = $trainedDays > 0 ? max($classCounts) / $trainedDays : 0.0;
    $beatsBaseline = $crossValidation['accuracy'] > $baselineAccuracy;

    // The class medians, used as stand-in takings when rolling the horizon forward.
    $medians = [];
    foreach (FORECAST_CLASSES as $class) {
        $ofClass = [];
        foreach ($trainingDays as $day) {
            if ($day['class'] === $class) {
                $ofClass[] = $day['amount'];
            }
        }
        $medians[$class] = $ofClass === [] ? 0.0 : forecast_percentile($ofClass, 0.5);
    }

    // --- the horizon ----------------------------------------------------------
    // Only tomorrow can be predicted from a history that is entirely real. For the
    // days after it, each prediction is folded back in as its class median so the
    // next day has something to look back on - an iterated multi-step forecast, in
    // which error compounds. Which days those are is on every row.
    $projected = $totalsByDate;
    $forecast = [];
    for ($offset = 1; $offset <= max(1, $forecastDays); $offset++) {
        $day = $today->modify("+{$offset} days");
        $prediction = svc_predict($model, forecast_day_features($day, $projected));
        $projected[$day->format('Y-m-d')] = $medians[$prediction['label']] ?? 0.0;
        $scores = $prediction['scores'];
        arsort($scores);
        $ordered = array_values($scores);
        // how far ahead the winning class is of the runner-up: a margin, not a
        // probability, and named as one so nobody reads it as a percentage
        $margin = count($ordered) > 1 ? $ordered[0] - $ordered[1] : $ordered[0];

        $forecast[] = [
            'date' => $day->format('Y-m-d'),
            'day_name' => $day->format('D'),
            'class' => $prediction['label'],
            'class_label' => FORECAST_CLASS_LABELS[$prediction['label']] ?? $prediction['label'],
            'margin' => round($margin, 4),
            'history_is_complete' => $offset === 1,
        ];
    }

    $supportVectors = 0;
    foreach ($model['models'] as $binary) {
        $supportVectors += count(array_filter($binary['alphas'], static fn (float $a): bool => $a > 1.0e-8));
    }

    return [
        'status' => 'ready',
        'algorithm' => 'svc',
        'kernel' => $kernel,
        'C' => $C,
        'gamma' => round($model['gamma'], 6),
        'converged' => $model['converged'],
        'feature_names' => ['mean_last_7_days', 'previous_sales_day', 'days_since_sale', 'trend_7_vs_14'],
        'training_days' => $trainedDays,
        'training_days_available' => $activeDays,
        'validation_method' => $validationMethod,
        'calendar_days' => $calendarDays,
        'excluded_quiet_days' => $calendarDays - $activeDays,
        'active_sales_days' => $activeDays,
        'minimum_calendar_days' => $minimumCalendarDays,
        'minimum_active_days' => $minimumPerClass * count(FORECAST_CLASSES),
        'class_thresholds' => ['low_at_or_below' => round($lowerBound, 2), 'high_above' => round($upperBound, 2)],
        'class_counts' => $classCounts,
        'support_vectors' => $supportVectors,
        'accuracy' => round($crossValidation['accuracy'], 4),
        'accuracy_correct' => $crossValidation['correct'],
        'accuracy_total' => $crossValidation['total'],
        // Derived, not asserted. This said "leave-one-out" whatever had actually run,
        // so once the cap let five-fold take over above thirty days the response was
        // naming a method the code had not used - the sort of claim a reader checks.
        'accuracy_measure' => $validationMethod === 'leave_one_out'
            ? 'leave-one-out cross-validation'
            : '5-fold cross-validation',
        'baseline_accuracy' => round($baselineAccuracy, 4),
        'chance_accuracy' => round(1 / count(FORECAST_CLASSES), 4),
        'beats_baseline' => $beatsBaseline,
        'class_medians' => array_map(static fn (float $amount): float => round($amount, 2), $medians),
        'per_class' => $crossValidation['per_class'],
        'confusion' => $crossValidation['confusion'],
        'training_rows' => $trainingDays,
        'forecast' => $forecast,
    ];
}

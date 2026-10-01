<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/sales_forecast_helpers.php';

require_method('GET');
require_auth('manager');

/**
 * How far ahead a projection may run, whatever range is on screen.
 *
 * Each day past tomorrow is built on the model's own answer for the day before, so
 * the error compounds; a year of that is not a forecast of anything. Thirty days is
 * as far as the iteration stays worth reading.
 */
const FORECAST_MAX_HORIZON_DAYS = 30;

$period = strtolower(trim((string) ($_GET['period'] ?? 'week')));
// The range says how many days; this only says whether to project at all.
$forecastWanted = (int) ($_GET['forecast_days'] ?? 1) !== 0;

if (!in_array($period, ['week', 'month', 'year', 'custom'], true)) {
    json_response(['success' => false, 'message' => 'Please select a valid sales period.'], 422);
}

$parseDate = static function (string $value): ?DateTimeImmutable {
    $date = DateTimeImmutable::createFromFormat('!Y-m-d', $value);
    return $date && $date->format('Y-m-d') === $value ? $date : null;
};

$today = new DateTimeImmutable('today');
$end = $today;
$start = match ($period) {
    'week' => $today->modify('-6 days'),
    'year' => $today->modify('-364 days'),
    default => $today->modify('-29 days'),
};

if ($period === 'custom') {
    $startValue = trim((string) ($_GET['start_date'] ?? ''));
    $endValue = trim((string) ($_GET['end_date'] ?? ''));
    $start = $parseDate($startValue);
    $end = $parseDate($endValue);

    if (!$start || !$end) {
        json_response(['success' => false, 'message' => 'Please select a valid custom date range.'], 422);
    }
    if ($start > $end) {
        json_response(['success' => false, 'message' => 'Start date cannot be later than end date.'], 422);
    }
    if ($end > $today) {
        json_response(['success' => false, 'message' => 'The custom range cannot end in the future.'], 422);
    }
    if (((int) $start->diff($end)->days + 1) > 366) {
        json_response(['success' => false, 'message' => 'The custom range cannot exceed 366 days.'], 422);
    }
}

// As far forward as the chart looks back, up to the ceiling. A week of history
// under a month of projection is mostly projection.
$rangeDays = (int) $start->diff($end)->days + 1;
$forecastDays = $forecastWanted ? min($rangeDays, FORECAST_MAX_HORIZON_DAYS) : 0;

// The chart answers with the days that were asked for, even when they are empty.
// Sliding back to wherever the sales are would draw February under a Month button
// on the first of October, and a shop that has recorded nothing since March would
// look busy. The screen offers that window as a button instead, and asking for it
// is what sends anchor=last_sale. A custom range names its own dates and never moves.
$anchorToLastSale = strtolower(trim((string) ($_GET['anchor'] ?? 'today'))) === 'last_sale';
$requestedStart = $start;
$requestedEnd = $end;
$windowShifted = false;

try {
    $lastSaleValue = db()->query('SELECT MAX(DATE(sale_date)) FROM sales')->fetchColumn();
    $lastSaleDate = $lastSaleValue ? (string) $lastSaleValue : null;

    if ($anchorToLastSale && $period !== 'custom' && $lastSaleDate !== null) {
        $lastDay = new DateTimeImmutable($lastSaleDate);

        if ($lastDay < $end) {
            $end = $lastDay;
            $start = $end->modify('-' . ($rangeDays - 1) . ' days');
            $windowShifted = true;
        }
    }

    $actualStatement = db()->prepare(
        'SELECT
            DATE(sale_date) AS sale_day,
            COALESCE(SUM(total_amount), 0) AS sales_total
         FROM sales
         WHERE sale_date >= :start_at AND sale_date < :end_before
         GROUP BY DATE(sale_date)
         ORDER BY sale_day ASC'
    );
    $actualStatement->execute([
        'start_at' => $start->format('Y-m-d 00:00:00'),
        'end_before' => $end->modify('+1 day')->format('Y-m-d 00:00:00'),
    ]);

    $actualMap = [];
    foreach ($actualStatement->fetchAll() as $row) {
        $actualMap[(string) $row['sale_day']] = [
            'sales' => max(0.0, (float) $row['sales_total']),
            'gross_profit' => 0.0,
        ];
    }

    $profitStatement = db()->prepare(
        'SELECT
            DATE(s.sale_date) AS sale_day,
            COALESCE(SUM(si.net_subtotal - (si.quantity * si.cost_per_unit_snapshot)), 0) AS gross_profit
         FROM sales s
         INNER JOIN sale_items si ON si.sale_id = s.id
         WHERE s.sale_date >= :start_at AND s.sale_date < :end_before
         GROUP BY DATE(s.sale_date)
         ORDER BY sale_day ASC'
    );
    $profitStatement->execute([
        'start_at' => $start->format('Y-m-d 00:00:00'),
        'end_before' => $end->modify('+1 day')->format('Y-m-d 00:00:00'),
    ]);
    foreach ($profitStatement->fetchAll() as $row) {
        $key = (string) $row['sale_day'];
        $actualMap[$key] ??= ['sales' => 0.0, 'gross_profit' => 0.0];
        $actualMap[$key]['gross_profit'] = (float) $row['gross_profit'];
    }

    $actual = [];
    for ($date = $start; $date <= $end; $date = $date->modify('+1 day')) {
        $key = $date->format('Y-m-d');
        $values = $actualMap[$key] ?? ['sales' => 0.0, 'gross_profit' => 0.0];
        $actual[] = [
            'date' => $key,
            'sales' => round((float) $values['sales'], 2),
            'gross_profit' => round((float) $values['gross_profit'], 2),
        ];
    }

    $response = [
        'success' => true,
        'period' => $period,
        'range' => [
            'start_date' => $start->format('Y-m-d'),
            'end_date' => $end->format('Y-m-d'),
            'granularity' => 'day',
            // What was asked for, and whether this answer was anchored elsewhere.
            'shifted' => $windowShifted,
            'requested_start_date' => $requestedStart->format('Y-m-d'),
            'requested_end_date' => $requestedEnd->format('Y-m-d'),
        ],
        // So the screen knows whether it has anywhere to offer when the asked-for
        // window turns out to be empty.
        'last_sale_date' => $lastSaleDate,
        'actual' => $actual,
        'forecast_status' => 'off',
        'forecast_horizon_days' => 0,
        'forecast' => [],
        'training_window_days' => 90,
        'training_days' => 0,
        'active_sales_days' => 0,
    ];

    if ($forecastDays === 0) {
        json_response($response);
    }

    if ($requestedEnd < $today) {
        $response['forecast_status'] = 'historical_range';
        $response['message'] = 'Forecast is available when the selected range ends today.';
        json_response($response);
    }

    $earliestValue = db()->query(
        'SELECT MIN(sale_date) FROM sales WHERE sale_date < CURRENT_DATE + INTERVAL 1 DAY'
    )->fetchColumn();

    if (!$earliestValue) {
        $response['forecast_status'] = 'insufficient_data';
        $response['message'] = 'Not enough sales history for a prediction.';
        json_response($response);
    }

    $earliest = new DateTimeImmutable((string) $earliestValue);
    // The whole recorded history. A calendar window cannot be the right size here:
    // this shop trades on roughly half the days, so ninety calendar days is forty-five
    // trading days on a good stretch and two on a bad one. The model keeps the most
    // recent FORECAST_MAX_TRAINING_DAYS trading days out of whatever it is given.
    $trainingStart = $earliest->setTime(0, 0);
    if ($trainingStart > $today) {
        $trainingStart = $today;
    }

    // Standing on the last day the books record, not on today. A forecast made from a
    // history that stops six months ago is a forecast about a closed shop.
    $latestValue = db()->query('SELECT MAX(DATE(sale_date)) FROM sales')->fetchColumn();
    $anchor = $latestValue ? new DateTimeImmutable((string) $latestValue) : $today;
    if ($anchor > $today) {
        $anchor = $today;
    }

    $trainingStatement = db()->prepare(
        'SELECT DATE(sale_date) AS sale_day, COALESCE(SUM(total_amount), 0) AS daily_total
         FROM sales
         WHERE sale_date >= :start_at AND sale_date < :end_before
         GROUP BY DATE(sale_date)
         ORDER BY sale_day ASC'
    );
    $trainingStatement->execute([
        'start_at' => $trainingStart->format('Y-m-d 00:00:00'),
        'end_before' => $anchor->modify('+1 day')->format('Y-m-d 00:00:00'),
    ]);

    $trainingMap = [];
    foreach ($trainingStatement->fetchAll() as $row) {
        $trainingMap[(string) $row['sale_day']] = max(0.0, (float) $row['daily_total']);
    }

    // keyed by date, because the features look back by calendar day
    $trainingTotals = [];
    for ($date = $trainingStart; $date <= $anchor; $date = $date->modify('+1 day')) {
        $trainingTotals[$date->format('Y-m-d')] = $trainingMap[$date->format('Y-m-d')] ?? 0.0;
    }

    // The classifier is trained on the whole recorded history, not on the window the
    // chart happens to be showing: a week's worth of days cannot train anything.
    $model = build_sales_forecast_model($trainingTotals, $anchor, $forecastDays);
    $response['training_days'] = $model['training_days'];
    $response['active_sales_days'] = $model['active_sales_days'];
    $response['excluded_quiet_days'] = $model['excluded_quiet_days'];
    $response['algorithm'] = $model['algorithm'];

    if ($model['status'] !== 'ready') {
        $response['forecast_status'] = 'insufficient_data';
        $response['message'] = sprintf(
            'Not enough recorded trading days to classify a day yet: %d of the %d needed, with at least %d in each of the three kinds.',
            $model['active_sales_days'],
            $model['minimum_active_days'],
            $model['minimum_per_class'] ?? 3
        );
        $response['minimum_calendar_days'] = $model['minimum_calendar_days'];
        $response['minimum_active_days'] = $model['minimum_active_days'];
        json_response($response);
    }

    $response = array_merge($response, [
        'forecast_status' => 'ready',
        'forecast_horizon_days' => $forecastDays,
        // Which day the forecast is made from, and whether that is today. The dashboard
        // says so on screen when it is not.
        'forecast_from' => $anchor->format('Y-m-d'),
        'forecast_is_current' => $anchor->format('Y-m-d') === $today->format('Y-m-d'),
        'kernel' => $model['kernel'],
        'C' => $model['C'],
        'gamma' => $model['gamma'],
        'converged' => $model['converged'],
        'feature_names' => $model['feature_names'],
        'support_vectors' => $model['support_vectors'],
        'class_thresholds' => $model['class_thresholds'],
        'class_counts' => $model['class_counts'],
        'class_medians' => $model['class_medians'],
        'accuracy' => $model['accuracy'],
        'accuracy_correct' => $model['accuracy_correct'],
        'accuracy_total' => $model['accuracy_total'],
        'accuracy_measure' => $model['accuracy_measure'],
        'baseline_accuracy' => $model['baseline_accuracy'],
        'chance_accuracy' => $model['chance_accuracy'],
        'beats_baseline' => $model['beats_baseline'],
        'confusion' => $model['confusion'],
        'per_class' => $model['per_class'],
        'forecast' => $model['forecast'],
    ]);

    json_response($response);
} catch (Throwable $exception) {
    forgecast_log('sales trend forecast error', $exception);
    json_response(['success' => false, 'message' => 'Unable to load the sales trend and forecast.'], 500);
}

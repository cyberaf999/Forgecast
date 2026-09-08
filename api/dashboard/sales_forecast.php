<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/sales_forecast_helpers.php';

require_method('GET');
require_auth('admin');

$period = strtolower(trim((string) ($_GET['period'] ?? 'month')));
$forecastDays = (int) ($_GET['forecast_days'] ?? 30);

if (!in_array($period, ['week', 'month', 'year', 'custom'], true)) {
    json_response(['success' => false, 'message' => 'Please select a valid sales period.'], 422);
}

if (!in_array($forecastDays, [0, 7, 30], true)) {
    json_response(['success' => false, 'message' => 'Please select a valid forecast period.'], 422);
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

try {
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
        ],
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

    if ($end < $today) {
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
    $windowStart = $today->modify('-89 days');
    $trainingStart = $earliest > $windowStart ? $earliest->setTime(0, 0) : $windowStart;
    if ($trainingStart > $today) {
        $trainingStart = $today;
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
        'end_before' => $today->modify('+1 day')->format('Y-m-d 00:00:00'),
    ]);

    $trainingMap = [];
    foreach ($trainingStatement->fetchAll() as $row) {
        $trainingMap[(string) $row['sale_day']] = max(0.0, (float) $row['daily_total']);
    }

    $dailyTotals = [];
    for ($date = $trainingStart; $date <= $today; $date = $date->modify('+1 day')) {
        $dailyTotals[] = $trainingMap[$date->format('Y-m-d')] ?? 0.0;
    }

    $model = build_sales_forecast_model($dailyTotals, $forecastDays, 14, 7);
    $response['training_days'] = $model['training_days'];
    $response['active_sales_days'] = $model['active_sales_days'];

    if ($model['status'] !== 'ready') {
        $response['forecast_status'] = 'insufficient_data';
        $response['message'] = 'Not enough sales history for a prediction.';
        $response['minimum_calendar_days'] = $model['minimum_calendar_days'];
        $response['minimum_active_days'] = $model['minimum_active_days'];
        json_response($response);
    }

    $forecast = [];
    foreach ($model['forecast'] as $offset => $amount) {
        $forecast[] = [
            'date' => $today->modify('+' . ($offset + 1) . ' days')->format('Y-m-d'),
            'amount' => $amount,
        ];
    }

    $response = array_merge($response, [
        'forecast_status' => 'ready',
        'forecast_horizon_days' => $forecastDays,
        'capped_outliers' => $model['capped_outliers'],
        'outlier_cap' => $model['outlier_cap'],
        'slope_per_day' => $model['slope_per_day'],
        'trend' => $model['trend'],
        'r_squared' => $model['r_squared'],
        'predicted_total' => $model['predicted_total'],
        'average_per_day' => $model['average_per_day'],
        'forecast' => $forecast,
    ]);

    json_response($response);
} catch (Throwable $exception) {
    error_log('FORGECAST sales trend forecast error: ' . $exception->getMessage());
    json_response(['success' => false, 'message' => 'Unable to load the sales trend and forecast.'], 500);
}

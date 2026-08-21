<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/sales_forecast_helpers.php';

require_method('GET');
require_auth('admin');

try {
    $today = new DateTimeImmutable('today');
    $earliestValue = db()->query('SELECT MIN(DATE(sale_date)) FROM sales WHERE sale_date < DATE_ADD(CURDATE(), INTERVAL 1 DAY)')->fetchColumn();
    if (!$earliestValue) {
        json_response([
            'success' => true,
            'status' => 'insufficient_data',
            'message' => 'Not enough sales history for a prediction.',
            'training_days' => 0,
            'active_sales_days' => 0,
            'minimum_calendar_days' => 14,
            'minimum_active_days' => 7,
            'history' => [],
            'forecast' => [],
        ]);
    }

    $earliest = new DateTimeImmutable((string) $earliestValue);
    $windowStart = $today->modify('-89 days');
    $start = $earliest > $windowStart ? $earliest : $windowStart;
    if ($start > $today) $start = $today;

    $statement = db()->prepare(
        'SELECT DATE(sale_date) AS sale_day, COALESCE(SUM(total_amount), 0) AS daily_total
         FROM sales
         WHERE DATE(sale_date) BETWEEN :start_date AND :end_date
         GROUP BY DATE(sale_date)
         ORDER BY sale_day ASC'
    );
    $statement->execute([
        'start_date' => $start->format('Y-m-d'),
        'end_date' => $today->format('Y-m-d'),
    ]);
    $aggregates = [];
    foreach ($statement->fetchAll() as $row) {
        $aggregates[(string) $row['sale_day']] = max(0.0, (float) $row['daily_total']);
    }

    $dates = [];
    $dailyTotals = [];
    for ($date = $start; $date <= $today; $date = $date->modify('+1 day')) {
        $key = $date->format('Y-m-d');
        $dates[] = $key;
        $dailyTotals[] = $aggregates[$key] ?? 0.0;
    }

    $model = build_sales_forecast_model($dailyTotals, 30, 14, 7);
    $historyOffset = max(0, count($dates) - 30);
    $history = [];
    for ($index = $historyOffset; $index < count($dates); $index++) {
        $history[] = ['date' => $dates[$index], 'amount' => round($dailyTotals[$index], 2)];
    }

    if ($model['status'] !== 'ready') {
        json_response([
            'success' => true,
            'status' => 'insufficient_data',
            'message' => 'Not enough sales history for a prediction.',
            'training_days' => $model['training_days'],
            'active_sales_days' => $model['active_sales_days'],
            'minimum_calendar_days' => $model['minimum_calendar_days'],
            'minimum_active_days' => $model['minimum_active_days'],
            'history' => $history,
            'forecast' => [],
        ]);
    }

    $forecast = [];
    foreach ($model['forecast'] as $offset => $amount) {
        $forecast[] = [
            'date' => $today->modify('+' . ($offset + 1) . ' days')->format('Y-m-d'),
            'amount' => $amount,
        ];
    }

    foreach ($history as $historyIndex => &$row) {
        $trainingIndex = $historyOffset + $historyIndex;
        $adjustedAmount = (float) ($model['adjusted_training_values'][$trainingIndex] ?? $row['amount']);
        $row['adjusted_amount'] = round($adjustedAmount, 2);
        $row['was_capped'] = (float) $row['amount'] > $adjustedAmount;
    }
    unset($row);

    json_response([
        'success' => true,
        'status' => 'ready',
        'training_window_days' => 90,
        'forecast_horizon_days' => 30,
        'training_days' => $model['training_days'],
        'active_sales_days' => $model['active_sales_days'],
        'capped_outliers' => $model['capped_outliers'],
        'outlier_cap' => $model['outlier_cap'],
        'slope_per_day' => $model['slope_per_day'],
        'trend' => $model['trend'],
        'r_squared' => $model['r_squared'],
        'predicted_total' => $model['predicted_total'],
        'average_per_day' => $model['average_per_day'],
        'history' => $history,
        'forecast' => $forecast,
    ]);
} catch (Throwable $exception) {
    error_log('FORGECAST sales forecast error: ' . $exception->getMessage());
    json_response(['success' => false, 'message' => 'Unable to calculate the sales prediction.'], 500);
}

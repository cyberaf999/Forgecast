<?php

declare(strict_types=1);

function forecast_percentile(array $values, float $percentile): float
{
    if ($values === []) return 0.0;
    $values = array_map('floatval', $values);
    sort($values, SORT_NUMERIC);
    $position = (count($values) - 1) * max(0.0, min(1.0, $percentile));
    $lower = (int) floor($position);
    $upper = (int) ceil($position);
    if ($lower === $upper) return $values[$lower];
    $weight = $position - $lower;
    return $values[$lower] + (($values[$upper] - $values[$lower]) * $weight);
}

function build_sales_forecast_model(
    array $dailyTotals,
    int $forecastDays = 30,
    int $minimumCalendarDays = 14,
    int $minimumActiveDays = 7
): array {
    $values = array_map(static fn($value): float => max(0.0, (float) $value), array_values($dailyTotals));
    $trainingDays = count($values);
    $activeValues = array_values(array_filter($values, static fn(float $value): bool => $value > 0));
    $activeDays = count($activeValues);

    if ($trainingDays < $minimumCalendarDays || $activeDays < $minimumActiveDays) {
        return [
            'status' => 'insufficient_data',
            'training_days' => $trainingDays,
            'active_sales_days' => $activeDays,
            'minimum_calendar_days' => $minimumCalendarDays,
            'minimum_active_days' => $minimumActiveDays,
            'forecast' => [],
        ];
    }

    $q1 = forecast_percentile($activeValues, 0.25);
    $q3 = forecast_percentile($activeValues, 0.75);
    $iqr = max(0.0, $q3 - $q1);
    $upperCap = max($q3, $q3 + (1.5 * $iqr));
    $cappedOutliers = 0;
    $adjusted = array_map(static function (float $value) use ($upperCap, &$cappedOutliers): float {
        if ($value > $upperCap) {
            $cappedOutliers++;
            return $upperCap;
        }
        return $value;
    }, $values);

    $n = count($adjusted);
    $sumX = (($n - 1) * $n) / 2;
    $sumY = array_sum($adjusted);
    $sumXX = 0.0;
    $sumXY = 0.0;
    foreach ($adjusted as $index => $value) {
        $sumXX += $index * $index;
        $sumXY += $index * $value;
    }
    $denominator = ($n * $sumXX) - ($sumX * $sumX);
    $slope = abs($denominator) < 0.0000001 ? 0.0 : (($n * $sumXY) - ($sumX * $sumY)) / $denominator;
    $intercept = ($sumY - ($slope * $sumX)) / $n;

    $mean = $sumY / $n;
    $residualSum = 0.0;
    $totalSum = 0.0;
    foreach ($adjusted as $index => $value) {
        $fitted = $intercept + ($slope * $index);
        $residualSum += ($value - $fitted) ** 2;
        $totalSum += ($value - $mean) ** 2;
    }
    $rSquared = $totalSum < 0.0000001 ? 1.0 : 1.0 - ($residualSum / $totalSum);
    $rSquared = max(0.0, min(1.0, $rSquared));

    $predictions = [];
    for ($offset = 0; $offset < max(1, $forecastDays); $offset++) {
        $predictions[] = round(max(0.0, $intercept + ($slope * ($n + $offset))), 2);
    }
    $predictedTotal = round(array_sum($predictions), 2);
    $stableTolerance = max(1.0, abs($mean) * 0.005);
    $trend = $slope > $stableTolerance ? 'increasing' : ($slope < -$stableTolerance ? 'decreasing' : 'stable');

    return [
        'status' => 'ready',
        'training_days' => $trainingDays,
        'active_sales_days' => $activeDays,
        'minimum_calendar_days' => $minimumCalendarDays,
        'minimum_active_days' => $minimumActiveDays,
        'outlier_cap' => round($upperCap, 2),
        'capped_outliers' => $cappedOutliers,
        'slope_per_day' => round($slope, 4),
        'intercept' => round($intercept, 4),
        'r_squared' => round($rSquared, 4),
        'trend' => $trend,
        'predicted_total' => $predictedTotal,
        'average_per_day' => round($predictedTotal / count($predictions), 2),
        'adjusted_training_values' => array_map(static fn(float $value): float => round($value, 2), $adjusted),
        'forecast' => $predictions,
    ];
}

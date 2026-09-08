<?php

declare(strict_types=1);

if (PHP_SAPI !== 'cli') exit(1);
require_once __DIR__ . '/../api/dashboard/sales_forecast_helpers.php';

function forecast_assert(bool $condition, string $message): void
{
    if (!$condition) throw new RuntimeException($message);
}

$manual = build_sales_forecast_model(array_map(static fn(int $x): int => (2 * $x) + 5, range(0, 19)));
forecast_assert($manual['status'] === 'ready', 'Linear dataset must be ready.');
forecast_assert(abs($manual['slope_per_day'] - 2.0) < 0.0001, 'Slope must match the manual calculation.');
forecast_assert(abs($manual['intercept'] - 5.0) < 0.0001, 'Intercept must match the manual calculation.');
forecast_assert(abs($manual['r_squared'] - 1.0) < 0.0001, 'Perfect linear data must have R-squared 1.');
forecast_assert(count($manual['forecast']) === 30, 'Forecast must contain exactly 30 values.');

$sevenDay = build_sales_forecast_model(array_map(static fn(int $x): int => (2 * $x) + 5, range(0, 19)), 7);
forecast_assert($sevenDay['status'] === 'ready', 'Seven-day forecast dataset must be ready.');
forecast_assert(count($sevenDay['forecast']) === 7, 'Seven-day forecast must contain exactly 7 values.');
forecast_assert(
    abs($sevenDay['predicted_total'] - array_sum($sevenDay['forecast'])) < 0.0001,
    'Seven-day predicted total must equal the sum of its daily predictions.'
);
forecast_assert(
    abs($sevenDay['average_per_day'] - ($sevenDay['predicted_total'] / 7)) < 0.01,
    'Seven-day average must use the selected forecast horizon.'
);

$increasing = build_sales_forecast_model(array_map(static fn(int $x): int => 100 + ($x * 25), range(0, 19)));
forecast_assert($increasing['trend'] === 'increasing', 'Increasing data must report an increasing trend.');

$decreasing = build_sales_forecast_model(array_map(static fn(int $x): int => 2000 - ($x * 50), range(0, 19)));
forecast_assert($decreasing['trend'] === 'decreasing', 'Decreasing data must report a decreasing trend.');
forecast_assert(min($decreasing['forecast']) >= 0, 'Predictions must never be negative.');

$flat = build_sales_forecast_model(array_fill(0, 20, 500));
forecast_assert($flat['trend'] === 'stable', 'Flat data must report a stable trend.');

$sparse = build_sales_forecast_model([100, 0, 0, 100, 0, 0, 100, 0, 0, 100, 0, 100, 0, 100, 0, 0, 0, 0, 0, 0]);
forecast_assert($sparse['status'] === 'insufficient_data', 'Fewer than seven selling days must be insufficient.');

$allZero = build_sales_forecast_model(array_fill(0, 30, 0));
forecast_assert($allZero['status'] === 'insufficient_data', 'All-zero history must be insufficient.');

$outlierValues = array_fill(0, 20, 100.0);
$outlierValues[18] = 100000.0;
$outlier = build_sales_forecast_model($outlierValues);
forecast_assert($outlier['capped_outliers'] === 1, 'One extreme day must be capped.');
forecast_assert($outlier['outlier_cap'] === 100.0, 'IQR cap must be based on ordinary non-zero sales days.');
forecast_assert(max($outlier['forecast']) < 1000, 'A capped outlier must not dominate the forecast.');

echo "Sales forecast tests passed.\n";

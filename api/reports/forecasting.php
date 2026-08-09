<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

require_method('GET');
require_auth('admin');

$granularity = strtolower(trim((string) ($_GET['granularity'] ?? 'monthly')));
if (!in_array($granularity, ['monthly', 'yearly'], true)) {
    $granularity = 'monthly';
}

$segment = trim((string) ($_GET['segment'] ?? ''));

function average_values(array $values): float
{
    $count = count($values);
    return $count > 0 ? array_sum($values) / $count : 0.0;
}

function moving_average(array $values, int $length = 3): float
{
    if (!$values) {
        return 0.0;
    }
    return average_values(array_slice($values, -$length));
}

function forecast_metrics(array $values): array
{
    if (count($values) < 5) {
        return ['r2' => null, 'rmse' => null, 'mae' => null, 'residuals' => []];
    }

    $actuals = [];
    $predictions = [];
    $residuals = [];

    for ($i = 3; $i < count($values); $i++) {
        $prediction = average_values(array_slice($values, $i - 3, 3));
        $actual = (float) $values[$i];
        $actuals[] = $actual;
        $predictions[] = $prediction;
        $residuals[] = $actual - $prediction;
    }

    $mae = average_values(array_map(static fn ($error) => abs((float) $error), $residuals));
    $rmse = sqrt(average_values(array_map(static fn ($error) => ((float) $error) ** 2, $residuals)));
    $meanActual = average_values($actuals);
    $sse = 0.0;
    $sst = 0.0;

    foreach ($actuals as $index => $actual) {
        $sse += ($actual - $predictions[$index]) ** 2;
        $sst += ($actual - $meanActual) ** 2;
    }

    $r2 = $sst > 0 ? 1 - ($sse / $sst) : null;

    return ['r2' => $r2, 'rmse' => $rmse, 'mae' => $mae, 'residuals' => array_slice($residuals, -8)];
}

function forecast_confidence(array $metrics, array $values): array
{
    $averageSales = average_values($values);
    $r2 = $metrics['r2'];
    $rmse = $metrics['rmse'];
    $rmseRatio = ($averageSales > 0 && $rmse !== null) ? ((float) $rmse / $averageSales) : null;
    $historyCount = count($values);

    if ($historyCount < 5 || $r2 === null || $rmseRatio === null) {
        return [
            'level' => 'needs-data',
            'label' => 'Needs more data',
            'short_label' => 'Needs data',
            'icon' => '!',
            'summary' => 'Forecast confidence will appear after more sales history is recorded.',
            'explanation' => 'The system needs at least 5 completed periods before it can compare actual sales against predicted sales.',
        ];
    }

    if ($r2 > 0.8 && $rmseRatio <= 0.25) {
        return [
            'level' => 'high',
            'label' => 'High confidence forecast',
            'short_label' => 'High confidence',
            'icon' => '✓',
            'summary' => 'Sales patterns are consistent enough to trust this forecast.',
            'explanation' => 'Recent sales are close to the model predictions, so the forecast is more reliable for planning.',
        ];
    }

    if ($r2 >= 0.5 && $r2 <= 0.8 && $rmseRatio <= 0.45) {
        return [
            'level' => 'moderate',
            'label' => 'Moderate confidence forecast',
            'short_label' => 'Moderate confidence',
            'icon' => '~',
            'summary' => 'Use this forecast as a planning guide, not an exact target.',
            'explanation' => 'Sales have some pattern, but there is still enough variation that the estimate may move.',
        ];
    }

    return [
        'level' => 'low',
        'label' => 'Low confidence forecast',
        'short_label' => 'Low confidence',
        'icon' => '!',
        'summary' => 'Treat this forecast carefully until more stable sales history is available.',
        'explanation' => 'Sales movement is still inconsistent, so the estimate may change noticeably as new data comes in.',
    ];
}

function next_period_label(string $period, string $granularity): string
{
    if ($granularity === 'yearly') {
        return (string) (((int) $period) + 1);
    }

    $date = DateTime::createFromFormat('Y-m-d', $period . '-01') ?: new DateTime('first day of this month');
    $date->modify('+1 month');
    return $date->format('Y-m');
}

function format_period_label(string $period, string $granularity): string
{
    if ($granularity === 'yearly') {
        return $period;
    }

    $date = DateTime::createFromFormat('Y-m-d', $period . '-01');
    return $date ? $date->format('M Y') : $period;
}

try {
    $periodExpr = $granularity === 'yearly' ? 'YEAR(s.sale_date)' : "DATE_FORMAT(s.sale_date, '%Y-%m')";
    $segmentCondition = $segment !== '' ? ' AND COALESCE(p.category, \'Uncategorized\') = :segment' : '';

    $periodStatement = db()->prepare(
        "SELECT {$periodExpr} AS period_key,
                SUM(si.subtotal) AS total_sales,
                SUM(si.quantity * si.cost_per_unit_snapshot) AS total_cost,
                SUM(si.subtotal - (si.quantity * si.cost_per_unit_snapshot)) AS income
         FROM sale_items si
         INNER JOIN sales s ON s.id = si.sale_id
         LEFT JOIN products p ON p.id = si.product_id
         WHERE 1 = 1{$segmentCondition}
         GROUP BY period_key
         ORDER BY period_key ASC"
    );

    if ($segment !== '') {
        $periodStatement->bindValue(':segment', $segment);
    }
    $periodStatement->execute();
    $periodRows = $periodStatement->fetchAll();

    $periods = array_map(static fn ($row) => (string) $row['period_key'], $periodRows);
    $salesValues = array_map(static fn ($row) => (float) $row['total_sales'], $periodRows);
    $incomeValues = array_map(static fn ($row) => (float) $row['income'], $periodRows);
    $currentSales = $salesValues ? (float) end($salesValues) : 0.0;
    $currentIncome = $incomeValues ? (float) end($incomeValues) : 0.0;

    $baseForecast = moving_average($salesValues, 3);
    $recentTrend = count($salesValues) >= 6
        ? average_values(array_slice($salesValues, -3)) - average_values(array_slice($salesValues, -6, 3))
        : 0.0;
    $seasonFactor = 1.0;
    $seasonalityApplied = false;

    if ($granularity === 'monthly' && count($salesValues) >= 24 && $periods) {
        $nextMonth = (int) substr(next_period_label((string) end($periods), 'monthly'), 5, 2);
        $sameMonthValues = [];
        foreach ($periods as $index => $period) {
            if ((int) substr($period, 5, 2) === $nextMonth) {
                $sameMonthValues[] = $salesValues[$index];
            }
        }
        $overallAvg = average_values($salesValues);
        if ($overallAvg > 0 && $sameMonthValues) {
            $seasonFactor = average_values($sameMonthValues) / $overallAvg;
            $seasonalityApplied = true;
        }
    }

    $forecastSales = max(0.0, ($baseForecast + ($recentTrend * 0.35)) * $seasonFactor);
    $metrics = forecast_metrics($salesValues);
    $fallbackBand = $forecastSales * ($granularity === 'yearly' ? 0.45 : 0.22);
    $band = max((float) ($metrics['rmse'] ?? 0), $fallbackBand);
    if ($granularity === 'yearly') {
        $band *= 1.4;
    }

    $nextPeriod = $periods ? next_period_label((string) end($periods), $granularity) : ($granularity === 'yearly' ? date('Y') : date('Y-m'));
    $growthRate = $currentSales > 0 ? (($forecastSales - $currentSales) / $currentSales) * 100 : null;

    $chartRows = [];
    foreach ($periods as $index => $period) {
        $chartRows[] = [
            'period' => $period,
            'label' => format_period_label($period, $granularity),
            'actual' => round($salesValues[$index], 2),
            'income' => round($incomeValues[$index] ?? 0, 2),
            'forecast' => null,
            'lower' => null,
            'upper' => null,
        ];
    }
    $chartRows[] = [
        'period' => $nextPeriod,
        'label' => format_period_label($nextPeriod, $granularity),
        'actual' => null,
        'income' => null,
        'forecast' => round($forecastSales, 2),
        'lower' => round(max(0, $forecastSales - $band), 2),
        'upper' => round($forecastSales + $band, 2),
    ];

    $categoryStatement = db()->query(
        'SELECT DISTINCT COALESCE(category, \'Uncategorized\') AS category
         FROM products
         WHERE is_archived = 0 AND is_deleted = 0
         ORDER BY category ASC'
    );
    $categories = array_values(array_filter(array_map(static fn ($row) => (string) $row['category'], $categoryStatement->fetchAll())));

    $segmentStatement = db()->prepare(
        "SELECT COALESCE(p.category, 'Uncategorized') AS category,
                {$periodExpr} AS period_key,
                SUM(si.subtotal) AS total_sales
         FROM sale_items si
         INNER JOIN sales s ON s.id = si.sale_id
         LEFT JOIN products p ON p.id = si.product_id
         GROUP BY category, period_key
         ORDER BY category ASC, period_key ASC"
    );
    $segmentStatement->execute();
    $segmentRows = $segmentStatement->fetchAll();

    $latestPeriod = $periods ? (string) end($periods) : '';
    $previousPeriod = count($periods) >= 2 ? $periods[count($periods) - 2] : '';
    $forecastRatio = $currentSales > 0 ? $forecastSales / $currentSales : 1.0;
    $segmentBreakdown = [];

    foreach ($categories as $category) {
        if ($segment !== '' && $category !== $segment) {
            continue;
        }
        $current = 0.0;
        $previous = 0.0;
        foreach ($segmentRows as $row) {
            if ((string) $row['category'] !== $category) {
                continue;
            }
            if ((string) $row['period_key'] === $latestPeriod) {
                $current = (float) $row['total_sales'];
            }
            if ((string) $row['period_key'] === $previousPeriod) {
                $previous = (float) $row['total_sales'];
            }
        }
        $categoryForecast = $current > 0 ? $current * $forecastRatio : 0.0;
        $change = $previous > 0 ? (($categoryForecast - $previous) / $previous) * 100 : null;
        $segmentBreakdown[] = [
            'segment' => $category,
            'current_sales' => round($current, 2),
            'forecast_sales' => round($categoryForecast, 2),
            'change_percent' => $change !== null ? round($change, 2) : null,
        ];
    }

    usort($segmentBreakdown, static fn ($a, $b) => $b['forecast_sales'] <=> $a['forecast_sales']);

    $metricsPayload = [
        'r2' => $metrics['r2'] !== null ? round((float) $metrics['r2'], 3) : null,
        'rmse' => $metrics['rmse'] !== null ? round((float) $metrics['rmse'], 2) : null,
        'mae' => $metrics['mae'] !== null ? round((float) $metrics['mae'], 2) : null,
    ];
    $confidence = forecast_confidence($metrics, $salesValues);

    $drivers = [
        [
            'label' => 'Recent Sales',
            'description' => 'Latest sales movement affects the next forecast.',
            'impact' => 40,
        ],
        [
            'label' => 'Sales Trend',
            'description' => 'Direction from recent periods.',
            'impact' => 30,
        ],
        [
            'label' => $seasonalityApplied ? 'Seasonality' : 'Limited History',
            'description' => $seasonalityApplied ? 'Monthly pattern was included.' : 'Needs more monthly data for stronger seasonality.',
            'impact' => $seasonalityApplied ? 20 : 8,
        ],
        [
            'label' => 'Category Mix',
            'description' => 'Product category contribution.',
            'impact' => 10,
        ],
    ];

    $direction = $growthRate === null ? 'stable' : ($growthRate >= 0 ? 'higher' : 'lower');
    $growthText = $growthRate === null ? 'not enough previous sales history' : abs(round($growthRate, 1)) . '% ' . $direction;
    $insight = "Projected sales are {$growthText} based on recent sales movement";
    $insight .= $seasonalityApplied ? ' and monthly seasonality.' : '. Seasonality will improve once more monthly history is available.';

    json_response([
        'success' => true,
        'granularity' => $granularity,
        'segment' => $segment,
        'categories' => $categories,
        'history_count' => count($salesValues),
        'disclaimer' => $granularity === 'yearly'
            ? 'Yearly forecast is a directional estimate and uses a wider confidence band because there are fewer yearly data points.'
            : 'Monthly forecast is more reliable with at least 24 months of sales history for seasonality detection.',
        'summary' => [
            'current_sales' => round($currentSales, 2),
            'current_income' => round($currentIncome, 2),
            'forecast_sales' => round($forecastSales, 2),
            'growth_rate' => $growthRate !== null ? round($growthRate, 2) : null,
            'r2' => $metricsPayload['r2'],
            'rmse' => $metricsPayload['rmse'],
            'mae' => $metricsPayload['mae'],
        ],
        'metrics' => $metricsPayload,
        'confidence' => $confidence,
        'chart' => $chartRows,
        'drivers' => $drivers,
        'segments' => $segmentBreakdown,
        'performance' => [
            'residuals' => array_map(static fn ($value) => round((float) $value, 2), $metrics['residuals']),
            'message' => count($salesValues) < 5 ? 'More sales history is needed for stable accuracy metrics.' : 'Back-tested using a moving average baseline.',
        ],
        'insight' => $insight,
    ]);
} catch (Throwable $exception) {
    json_response([
        'success' => false,
        'message' => 'Unable to load forecasting data.',
        'error' => $exception->getMessage(),
    ], 500);
}

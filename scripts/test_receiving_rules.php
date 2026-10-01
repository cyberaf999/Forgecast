<?php

declare(strict_types=1);

/**
 * Two things a purchase order could not do, and now can.
 *
 * A sheet of yero arrives whole or not at all, but the system let 1.25 of one be
 * received, because nothing anywhere knew the difference between a unit you count
 * and a unit you measure. Cement by the kilo and paint by the litre really do come
 * in parts, so the rule has to be the unit's, not a blanket ban on decimals.
 *
 * And an order that arrived in part with the rest never coming had nowhere to go:
 * receiving could not end it, cancelling would deny the delivery already on the
 * shelf, so it sat at Partially Received for good.
 *
 *   C:\xampp\php\php.exe scripts\test_receiving_rules.php
 */

$root = dirname(__DIR__);
require_once $root . '/api/config/validation.php';

$failures = 0;
$checks = 0;

function check(string $label, bool $ok, $detail = ''): void
{
    global $failures, $checks;
    $checks++;
    $failures += $ok ? 0 : 1;
    $shown = is_scalar($detail) ? (string) $detail : json_encode($detail);
    echo ($ok ? '  ok   ' : '  FAIL ') . $label . ($ok ? '' : '  -> ' . substr($shown, 0, 200)) . PHP_EOL;
}

echo '== units this shop counts' . PHP_EOL;
foreach (['Piece', 'Box', 'Set', 'Roll', 'Pair', 'Sack', 'Bags', 'Pack', 'Bottle'] as $unit) {
    check("{$unit}: a whole one is fine", validation_quantity_problem(2.0, $unit) === null);
    check("{$unit}: a quarter of one is refused", validation_quantity_problem(1.25, $unit) !== null,
        (string) validation_quantity_problem(1.25, $unit));
}

echo PHP_EOL . '== units this shop measures' . PHP_EOL;
foreach (['Meter', 'Kilogram', 'Liter', 'Gallon', 'Cubic Meter'] as $unit) {
    check("{$unit}: a quarter is fine", validation_quantity_problem(1.25, $unit) === null,
        (string) validation_quantity_problem(1.25, $unit));
    check("{$unit}: a half is fine", validation_quantity_problem(0.5, $unit) === null);
    check("{$unit}: a whole one is fine", validation_quantity_problem(3.0, $unit) === null);
}

echo PHP_EOL . '== the yero on the screenshot' . PHP_EOL;
$problem = validation_quantity_problem(1.25, 'Piece');
check('1.25 Pieces is refused', $problem !== null);
check('and the refusal says why, in the shop\'s words',
    $problem !== null && str_contains($problem, 'counted, not measured'), (string) $problem);
check('2 Pieces, which is what was ordered, is fine',
    validation_quantity_problem(2.0, 'Piece') === null);

echo PHP_EOL . '== finer than a quarter is not a thing either' . PHP_EOL;
check('0.1 of a metre is refused', validation_quantity_problem(0.1, 'Meter') !== null,
    (string) validation_quantity_problem(0.1, 'Meter'));
check('1.33 kilos is refused', validation_quantity_problem(1.33, 'Kilogram') !== null);
check('0.75 of a litre is fine', validation_quantity_problem(0.75, 'Liter') === null);

echo PHP_EOL . '== CONTROL: the rule is the unit\'s, not a ban on decimals' . PHP_EOL;
check('the same 1.25 passes for a metre and fails for a piece',
    validation_quantity_problem(1.25, 'Meter') === null
    && validation_quantity_problem(1.25, 'Piece') !== null);
check('an unknown unit is treated as counted, which is the safe way to be wrong',
    validation_quantity_problem(1.5, 'Whatsit') !== null,
    (string) validation_quantity_problem(1.5, 'Whatsit'));
check('a missing unit is too', validation_quantity_problem(1.5, null) !== null);

echo PHP_EOL . '== the endpoints ask the rule' . PHP_EOL;
foreach ([
    'api/stock_receiving/create.php' => 'receiving',
    'api/purchase_orders/save.php' => 'ordering',
] as $file => $what) {
    $source = file_get_contents($root . '/' . $file);
    check("{$what} calls validation_quantity_problem", str_contains($source, 'validation_quantity_problem'));
    check("{$what} loads the shared rule", str_contains($source, "config/validation.php"));
}

echo PHP_EOL . '== an order that will never be completed' . PHP_EOL;
$close = file_get_contents($root . '/api/purchase_orders/close.php');
check('closing exists', $close !== false);
check('only a partially received order may be closed',
    str_contains($close, "\$order['status'] !== 'PARTIALLY_RECEIVED'"));
check('an order with nothing received is sent to cancel instead',
    str_contains($close, 'cancel it rather than closing it'));
check('a fully received order is already complete',
    str_contains($close, 'already complete'));
check('a reason is required', str_contains($close, 'A reason is required'));
check('who closed it and when are recorded',
    str_contains($close, 'closed_by') && str_contains($close, 'closed_at'));
check('the shortfall is written to the activity log',
    str_contains($close, 'short on') && str_contains($close, 'log_activity'));

$create = file_get_contents($root . '/api/stock_receiving/create.php');
check('CONTROL: a closed order can no longer receive stock',
    str_contains($create, "['ORDERED', 'PARTIALLY_RECEIVED']")
    && !str_contains($create, "'CLOSED'"),
    'receiving accepts only ORDERED and PARTIALLY_RECEIVED');

$cancel = file_get_contents($root . '/api/purchase_orders/cancel.php');
check('CONTROL: cancelling still refuses a partially received order',
    str_contains($cancel, "\$order['status'] !== 'ORDERED'"));

echo PHP_EOL . $failures . ' failed, ' . $checks . ' checks' . PHP_EOL;
exit($failures > 0 ? 1 : 0);

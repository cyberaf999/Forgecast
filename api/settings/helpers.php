<?php

declare(strict_types=1);

function store_settings_row(bool $forUpdate = false): array
{
    // A locking read must always hit the database; plain reads can reuse the
    // request-scoped cache populated by bootstrap.php.
    if (!$forUpdate && function_exists('store_settings_cached')) {
        $cached = store_settings_cached();
        if ($cached !== []) {
            return $cached;
        }
    }

    $sql = 'SELECT * FROM store_settings WHERE id = 1 LIMIT 1' . ($forUpdate ? ' FOR UPDATE' : '');
    $row = db()->query($sql)->fetch();

    if (!$row) {
        throw new RuntimeException('Store settings are not initialized.');
    }

    return $row;
}

/** Every method the system knows, in the order the Point of Sale shows them. */
const PAYMENT_METHODS = [
    'cash' => 'Cash',
    'gcash' => 'GCash',
    'card' => 'Card',
    'bank_transfer' => 'Bank transfer',
];

/**
 * The methods this store takes. Cash is always one of them: a counter that
 * cannot accept cash is a setting nobody meant to save.
 */
function payment_methods_enabled(?array $row = null): array
{
    $row ??= store_settings_row();
    $saved = array_filter(array_map('trim', explode(',', (string) ($row['payment_methods'] ?? 'cash'))));
    $enabled = array_values(array_intersect(array_keys(PAYMENT_METHODS), $saved));

    return in_array('cash', $enabled, true) ? $enabled : array_merge(['cash'], $enabled);
}

function payment_method_label(string $method): string
{
    return PAYMENT_METHODS[$method] ?? 'Cash';
}

function store_settings_payload(array $row): array
{
    return [
        'storeName' => (string) $row['store_name'],
        'storeContact' => (string) ($row['contact_number'] ?? ''),
        'storeEmail' => (string) ($row['email'] ?? ''),
        'storeAddress' => (string) ($row['address'] ?? ''),
        'storeLogo' => (string) ($row['logo_path'] ?? ''),
        'receiptPaperSize' => (string) $row['receipt_paper_size'],
        'receiptFooter' => (string) $row['receipt_footer'],
        'showStoreLogo' => (bool) $row['show_store_logo'],
        'showCashierName' => (bool) $row['show_cashier_name'],
        'showCustomerName' => (bool) ($row['show_customer_name'] ?? 1),
        'showReceiptDateTime' => (bool) $row['show_receipt_datetime'],
        'showStoreContact' => (bool) $row['show_store_contact'],
        'showStoreAddress' => (bool) $row['show_store_address'],
        'lowStockThreshold' => (int) $row['low_stock_threshold'],
        'blockOverstock' => (bool) $row['block_overstock'],
        'maxDiscountPercent' => number_format((float) ($row['max_discount_percent'] ?? 20), 2, '.', ''),
        'paymentMethods' => payment_methods_enabled($row),
        'expenseLockDays' => (int) ($row['expense_lock_days'] ?? 30),
        'loginLimit' => (int) $row['login_limit'],
        'cooldownMinutes' => (int) $row['cooldown_minutes'],
        'sessionTimeout' => (int) $row['session_timeout_minutes'],
    ];
}

function boolean_setting(mixed $value): int
{
    return filter_var($value, FILTER_VALIDATE_BOOLEAN) ? 1 : 0;
}

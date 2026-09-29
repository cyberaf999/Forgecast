<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../activity/helpers.php';
require_once __DIR__ . '/helpers.php';

require_method('POST');
$user = require_auth('manager');
$data = request_data();
$settings = $data['settings'] ?? null;

if (!is_array($settings) || $settings === []) {
    json_response(['success' => false, 'message' => 'No settings were provided.'], 422);
}

$columnMap = [
    'storeName' => 'store_name',
    'storeContact' => 'contact_number',
    'storeEmail' => 'email',
    'storeAddress' => 'address',
    'receiptPaperSize' => 'receipt_paper_size',
    'receiptFooter' => 'receipt_footer',
    'showStoreLogo' => 'show_store_logo',
    'showCashierName' => 'show_cashier_name',
    'showCustomerName' => 'show_customer_name',
    'showReceiptDateTime' => 'show_receipt_datetime',
    'showStoreContact' => 'show_store_contact',
    'showStoreAddress' => 'show_store_address',
    'lowStockThreshold' => 'low_stock_threshold',
    'blockOverstock' => 'block_overstock',
    'maxDiscountPercent' => 'max_discount_percent',
    'paymentMethods' => 'payment_methods',
    'expenseLockDays' => 'expense_lock_days',
    'loginLimit' => 'login_limit',
    'cooldownMinutes' => 'cooldown_minutes',
    'sessionTimeout' => 'session_timeout_minutes',
];

$values = [];
$changedKeys = [];

foreach ($settings as $key => $value) {
    if ($key === 'storeLogo') {
        continue;
    }
    if (!isset($columnMap[$key])) {
        json_response(['success' => false, 'message' => 'Unknown setting: ' . $key], 422);
    }

    switch ($key) {
        case 'storeName':
            $value = trim((string) $value);
            if ($value === '' || mb_strlen($value) > 120
                || !preg_match('/[\p{L}\p{N}]/u', $value)
                || !preg_match("/^[\\p{L}\\p{M}\\p{N} &.,'()\\/-]+$/u", $value)) {
                json_response(['success' => false, 'message' => 'Store name is required and contains invalid characters or emoji.'], 422);
            }
            break;
        case 'storeContact':
            $value = trim((string) $value);
            if (!preg_match('/^\d{11}$/', $value)) {
                json_response(['success' => false, 'message' => 'Store contact number must contain exactly 11 digits.'], 422);
            }
            break;
        case 'storeEmail':
            $value = strtolower(trim((string) $value));
            if ($value !== '' && (!filter_var($value, FILTER_VALIDATE_EMAIL) || mb_strlen($value) > 150)) {
                json_response(['success' => false, 'message' => 'Enter a valid store email.'], 422);
            }
            $value = $value !== '' ? $value : null;
            break;
        case 'storeAddress':
            $value = trim((string) $value);
            if (mb_strlen($value) > 255
                || ($value !== '' && !preg_match("/^[\\p{L}\\p{M}\\p{N} &.,'#()\\/-]+$/u", $value))) {
                json_response(['success' => false, 'message' => 'Store address contains invalid characters or emoji.'], 422);
            }
            $value = $value !== '' ? $value : null;
            break;
        case 'receiptPaperSize':
            $value = (string) $value;
            if (!in_array($value, ['58mm', '80mm'], true)) json_response(['success' => false, 'message' => 'Invalid receipt paper size.'], 422);
            break;
        case 'receiptFooter':
            $value = trim((string) $value);
            if ($value === '' || mb_strlen($value) > 255) json_response(['success' => false, 'message' => 'Receipt footer is required and must not exceed 255 characters.'], 422);
            break;
        case 'lowStockThreshold':
            $value = (int) $value;
            if ($value < 1 || $value > 100) json_response(['success' => false, 'message' => 'Low stock threshold must be from 1 to 100.'], 422);
            break;
        case 'maxDiscountPercent':
            if (!is_numeric((string) $value)) json_response(['success' => false, 'message' => 'Maximum discount must be a valid percentage.'], 422);
            $value = round((float) $value, 2);
            if ($value < 0 || $value > 100) json_response(['success' => false, 'message' => 'Maximum discount must be from 0 to 100%.'], 422);
            break;
        case 'paymentMethods':
            // Cash is never taken away: a counter that cannot accept cash is a
            // setting nobody meant to save.
            $chosen = is_array($value) ? $value : explode(',', (string) $value);
            $chosen = array_values(array_intersect(array_keys(PAYMENT_METHODS), array_map(static fn ($item): string => trim((string) $item), $chosen)));
            if (!in_array('cash', $chosen, true)) {
                array_unshift($chosen, 'cash');
            }
            $value = implode(',', $chosen);
            break;
        case 'expenseLockDays':
            if (!is_numeric((string) $value) || (int) $value != $value) json_response(['success' => false, 'message' => 'Expense lock must be a whole number of days.'], 422);
            $value = (int) $value;
            if ($value < 1 || $value > 365) json_response(['success' => false, 'message' => 'Expense lock must be from 1 to 365 days.'], 422);
            break;
        case 'loginLimit':
            $value = (int) $value;
            if ($value < 1 || $value > 10) json_response(['success' => false, 'message' => 'Login limit must be from 1 to 10.'], 422);
            break;
        case 'cooldownMinutes':
            $value = (int) $value;
            if ($value < 1 || $value > 60) json_response(['success' => false, 'message' => 'Cooldown must be from 1 to 60 minutes.'], 422);
            break;
        case 'sessionTimeout':
            $value = (int) $value;
            if ($value < 5 || $value > 480) json_response(['success' => false, 'message' => 'Session timeout must be from 5 to 480 minutes.'], 422);
            break;
        default:
            $value = boolean_setting($value);
    }

    $values[$columnMap[$key]] = $value;
    $changedKeys[] = $key;
}

$newLogoPath = null;
$oldLogoToDelete = null;

try {
    db()->beginTransaction();
    $oldRow = store_settings_row(true);

    if (array_key_exists('storeLogo', $settings)) {
        $logoValue = trim((string) $settings['storeLogo']);
        $currentLogo = (string) ($oldRow['logo_path'] ?? '');

        if ($logoValue === '') {
            $values['logo_path'] = null;
            $oldLogoToDelete = $currentLogo;
        } elseif (str_starts_with($logoValue, 'data:image/')) {
            if (!preg_match('#^data:image/(png|jpeg|webp);base64,([A-Za-z0-9+/=\r\n]+)$#', $logoValue, $matches)) {
                json_response(['success' => false, 'message' => 'Invalid store logo.'], 422);
            }

            $binary = base64_decode($matches[2], true);
            if ($binary === false || strlen($binary) > 1024 * 1024) {
                json_response(['success' => false, 'message' => 'Store logo must be a valid image up to 1MB.'], 422);
            }

            $imageInfo = @getimagesizefromstring($binary);
            $mime = $imageInfo['mime'] ?? '';
            $extensions = ['image/png' => 'png', 'image/jpeg' => 'jpg', 'image/webp' => 'webp'];
            if (!isset($extensions[$mime])) {
                json_response(['success' => false, 'message' => 'Store logo must be PNG, JPEG, or WebP.'], 422);
            }

            $uploadDirectory = dirname(__DIR__, 2) . '/uploads/store';
            if (!is_dir($uploadDirectory) && !mkdir($uploadDirectory, 0755, true) && !is_dir($uploadDirectory)) {
                throw new RuntimeException('Unable to create the store logo directory.');
            }

            $filename = 'store-logo-' . bin2hex(random_bytes(8)) . '.' . $extensions[$mime];
            $absolutePath = $uploadDirectory . '/' . $filename;
            if (file_put_contents($absolutePath, $binary, LOCK_EX) === false) {
                throw new RuntimeException('Unable to save the store logo.');
            }

            $newLogoPath = 'uploads/store/' . $filename;
            $values['logo_path'] = $newLogoPath;
            $oldLogoToDelete = $currentLogo;
        } elseif (!hash_equals($currentLogo, $logoValue)) {
            json_response(['success' => false, 'message' => 'Invalid store logo reference.'], 422);
        }

        $changedKeys[] = 'storeLogo';
    }

    if ($values === []) {
        json_response(['success' => false, 'message' => 'No valid settings were provided.'], 422);
    }

    $assignments = [];
    $parameters = ['updated_by' => (int) $user['id']];
    foreach ($values as $column => $value) {
        $assignments[] = "{$column} = :{$column}";
        $parameters[$column] = $value;
    }
    $assignments[] = 'is_initialized = 1';
    $assignments[] = 'updated_by = :updated_by';

    $statement = db()->prepare('UPDATE store_settings SET ' . implode(', ', $assignments) . ' WHERE id = 1');
    $statement->execute($parameters);

    store_settings_forget();
    $newRow = store_settings_row();
    log_activity(
        $user,
        'settings',
        'UPDATE',
        'Updated system settings',
        'Changed: ' . implode(', ', array_unique($changedKeys)),
        json_encode(store_settings_payload($oldRow), JSON_UNESCAPED_UNICODE),
        json_encode(store_settings_payload($newRow), JSON_UNESCAPED_UNICODE)
    );
    db()->commit();

    if ($oldLogoToDelete !== '' && $oldLogoToDelete !== $newLogoPath && str_starts_with($oldLogoToDelete, 'uploads/store/')) {
        $oldAbsolutePath = dirname(__DIR__, 2) . '/uploads/store/' . basename($oldLogoToDelete);
        if (is_file($oldAbsolutePath)) @unlink($oldAbsolutePath);
    }

    json_response(['success' => true, 'message' => 'Settings saved successfully.', 'settings' => store_settings_payload($newRow)]);
} catch (Throwable $exception) {
    if (db()->inTransaction()) db()->rollBack();
    if ($newLogoPath !== null) {
        $newAbsolutePath = dirname(__DIR__, 2) . '/uploads/store/' . basename($newLogoPath);
        if (is_file($newAbsolutePath)) @unlink($newAbsolutePath);
    }
    server_error($exception, 'Unable to save settings.');
}

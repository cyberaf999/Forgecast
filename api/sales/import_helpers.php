<?php

declare(strict_types=1);

/**
 * Reads a file of sales that already happened and decides whether it may be kept.
 *
 * The rule that shapes everything here: an imported sale moves no stock. These are
 * records of trade the shop already did - before this system, or in a book beside
 * the till - and the shelf count already reflects them. Deducting again would
 * quietly wreck the stock of every product in the file, and nothing on screen would
 * say why.
 *
 * Everything else about the row is recorded exactly as a sale rung up at the
 * counter records it, including how much stock the line consumed at the time, so
 * reports cannot tell the two apart and do not have to.
 *
 * One row per sale line. Lines that share a receipt number are one sale, which is
 * how a till exports and how a receipt book reads.
 */

const SALE_IMPORT_MAX_BYTES = 5242880;
/**
 * Measured on this shop's own history: 6,588 rows parse in 0.1s, validate in 0.1s
 * and write in 1.0s, all inside one transaction. Five thousand was a guess that a
 * real two-year file walked straight into; twenty thousand is three times the
 * largest file this shop can produce and still answers in seconds.
 */
const SALE_IMPORT_MAX_ROWS = 20000;

function sale_import_headers(): array
{
    return [
        'receipt_no', 'sale_date', 'product_code', 'quantity', 'unit_price',
        'sale_mode', 'payment_method', 'customer_name', 'discount_amount',
    ];
}

function sale_import_template_headers(): array
{
    return [
        'Receipt No', 'Sale Date', 'Product Code', 'Quantity', 'Unit Price',
        'Sale Mode (retail/wholesale)', 'Payment Method', 'Customer Name (wholesale only)',
        'Sale Discount (Optional)',
    ];
}

function sale_import_required_headers(): array
{
    return ['receipt_no', 'sale_date', 'product_code', 'quantity', 'unit_price'];
}

/** Values that belong to the sale rather than the line, so every row of one receipt must agree. */
function sale_import_sale_level_fields(): array
{
    return ['sale_date', 'payment_method', 'customer_name', 'discount_amount'];
}

function sale_import_payment_methods(): array
{
    return ['cash', 'gcash', 'card', 'bank_transfer'];
}

function sale_import_key(string $value): string
{
    return strtolower(trim($value));
}

function sale_import_uploaded_file(): array
{
    $upload = $_FILES['file'] ?? null;
    if (!is_array($upload) || ($upload['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) {
        throw new InvalidArgumentException('Choose a CSV file to import.');
    }
    if (($upload['size'] ?? 0) > SALE_IMPORT_MAX_BYTES) {
        throw new InvalidArgumentException('That file is larger than 5 MB.');
    }
    $name = (string) ($upload['name'] ?? 'sales.csv');
    if (!preg_match('/\.csv$/i', $name)) {
        throw new InvalidArgumentException('Only .csv files can be imported.');
    }
    if (!is_uploaded_file((string) ($upload['tmp_name'] ?? ''))) {
        throw new InvalidArgumentException('The upload did not arrive completely. Try again.');
    }

    return ['path' => (string) $upload['tmp_name'], 'name' => $name];
}

/**
 * Reads the file into rows keyed by column name.
 *
 * A byte-order mark on the first header is stripped: Excel writes one, and without
 * this the first column is never recognised and every row fails for a reason the
 * person cannot see in their spreadsheet.
 */
function sale_import_parse_csv(string $path): array
{
    $handle = fopen($path, 'rb');
    if ($handle === false) {
        throw new InvalidArgumentException('That file could not be read.');
    }

    try {
        $header = fgetcsv($handle);
        if (!is_array($header)) {
            throw new InvalidArgumentException('That file is empty.');
        }
        $header[0] = preg_replace('/^\xEF\xBB\xBF/', '', (string) $header[0]);

        $columns = [];
        foreach ($header as $index => $label) {
            $columns[$index] = sale_import_normalise_header((string) $label);
        }

        $missing = array_diff(sale_import_required_headers(), array_values($columns));
        if ($missing !== []) {
            throw new InvalidArgumentException(
                'The CSV is missing these columns: ' . implode(', ', $missing)
                . '. Download the template and use its header row.'
            );
        }

        $rows = [];
        $lineNumber = 1;
        while (($line = fgetcsv($handle)) !== false) {
            $lineNumber++;
            if ($line === [null] || (count($line) === 1 && trim((string) $line[0]) === '')) {
                continue;
            }
            // The template carries its instructions and a worked sample in the file
            // itself, marked with #, because a note in a dialog is gone by the time
            // the spreadsheet is open. They are skipped rather than failed.
            if (str_starts_with(ltrim((string) ($line[0] ?? '')), '#')) {
                continue;
            }
            if (count($rows) >= SALE_IMPORT_MAX_ROWS) {
                throw new InvalidArgumentException(
                    'That file has more than ' . SALE_IMPORT_MAX_ROWS . ' rows. Split it and import each part.'
                );
            }
            $row = ['line' => $lineNumber];
            foreach ($columns as $index => $name) {
                if ($name === '') {
                    continue;
                }
                $row[$name] = trim((string) ($line[$index] ?? ''));
            }
            foreach (sale_import_headers() as $name) {
                $row[$name] = $row[$name] ?? '';
            }
            $rows[] = $row;
        }

        return $rows;
    } finally {
        fclose($handle);
    }
}

/**
 * Accepts the template's friendly labels and the plain field names alike, so a file
 * saved straight out of the template works without being edited first.
 */
function sale_import_normalise_header(string $label): string
{
    $plain = strtolower(trim($label));
    $plain = preg_replace('/\(.*?\)/', '', $plain) ?? $plain;
    $plain = preg_replace('/[^a-z0-9]+/', '_', $plain) ?? $plain;
    $plain = trim($plain, '_');

    $aliases = [
        'receipt' => 'receipt_no', 'receipt_number' => 'receipt_no', 'receipt_no' => 'receipt_no',
        'date' => 'sale_date', 'sale_date' => 'sale_date',
        'product' => 'product_code', 'product_code' => 'product_code', 'code' => 'product_code',
        'qty' => 'quantity', 'quantity' => 'quantity',
        'price' => 'unit_price', 'unit_price' => 'unit_price', 'selling_price' => 'unit_price',
        'mode' => 'sale_mode', 'sale_mode' => 'sale_mode',
        'payment' => 'payment_method', 'payment_method' => 'payment_method',
        'customer' => 'customer_name', 'customer_name' => 'customer_name',
        'discount' => 'discount_amount', 'sale_discount' => 'discount_amount',
        'discount_amount' => 'discount_amount',
    ];

    return $aliases[$plain] ?? $plain;
}

function sale_import_is_decimal(string $value): bool
{
    return $value !== '' && preg_match('/^\d{1,10}(\.\d{1,2})?$/', $value) === 1;
}

/**
 * A date without a time is the start of that day.
 *
 * Returns null when the text is not a date this shop could have traded on, which
 * includes a date in the future: a record of something that already happened
 * cannot be dated tomorrow, and a typo in the year is the usual cause.
 */
function sale_import_parse_date(string $value): ?string
{
    $value = trim($value);
    if ($value === '') {
        return null;
    }

    $formats = ['Y-m-d H:i:s', 'Y-m-d H:i', 'Y-m-d', 'd/m/Y H:i', 'd/m/Y', 'm/d/Y'];
    foreach ($formats as $format) {
        $parsed = DateTimeImmutable::createFromFormat($format, $value);
        $errors = DateTimeImmutable::getLastErrors();
        if ($parsed === false || ($errors && ($errors['warning_count'] || $errors['error_count']))) {
            continue;
        }
        if (!str_contains($format, 'H')) {
            $parsed = $parsed->setTime(0, 0, 0);
        }
        if ($parsed > new DateTimeImmutable('now')) {
            return null;
        }
        if ($parsed < new DateTimeImmutable('2000-01-01')) {
            return null;
        }
        return $parsed->format('Y-m-d H:i:s');
    }

    return null;
}

/**
 * Decides whether the whole file may be kept, and what it would write.
 *
 * Nothing partial: a file is imported entire or not at all. A half-applied day of
 * trade is worse than a rejected one, because the rejection says so and the half
 * does not.
 *
 * The report is per row, because a person fixes a spreadsheet by line number.
 */
function sale_import_validate(PDO $pdo, array $rows): array
{
    $fileErrors = [];
    if ($rows === []) {
        $fileErrors[] = 'That file has no rows under its header.';
    }

    $products = sale_import_load_products($pdo, $rows);
    $customers = sale_import_load_customers($pdo, $rows);
    $taken = sale_import_existing_receipts($pdo, $rows);

    $reported = [];
    $groups = [];
    foreach ($rows as $row) {
        $errors = [];
        $receipt = trim((string) $row['receipt_no']);
        if ($receipt === '') {
            $errors[] = 'Receipt No is required.';
        } elseif (mb_strlen($receipt) > 40) {
            $errors[] = 'Receipt No is longer than 40 characters.';
        } elseif (isset($taken[sale_import_key($receipt)])) {
            $errors[] = 'Receipt ' . $receipt . ' is already recorded.';
        }

        // Required of the receipt, not of every line: see sale_import_group_receipts.
        $rawDate = (string) $row['sale_date'];
        $soldAt = $rawDate === '' ? null : sale_import_parse_date($rawDate);
        if ($rawDate !== '' && $soldAt === null) {
            $errors[] = 'Sale Date is not a past date this shop could have traded on.';
        }

        $code = sale_import_key((string) $row['product_code']);
        $product = $products[$code] ?? null;
        if ((string) $row['product_code'] === '') {
            $errors[] = 'Product Code is required.';
        } elseif ($product === null) {
            $errors[] = 'No product has the code ' . $row['product_code'] . '.';
        }

        $quantity = (string) $row['quantity'];
        if (!sale_import_is_decimal($quantity) || (float) $quantity <= 0) {
            $errors[] = 'Quantity must be a number greater than zero.';
        }

        $price = (string) $row['unit_price'];
        if (!sale_import_is_decimal($price)) {
            $errors[] = 'Unit Price must be a number.';
        }

        $mode = sale_import_key((string) $row['sale_mode']) ?: 'retail';
        if (!in_array($mode, ['retail', 'wholesale'], true)) {
            $errors[] = 'Sale Mode must be retail or wholesale.';
        }

        $payment = sale_import_key((string) $row['payment_method']);
        if ($payment !== '' && !in_array($payment, sale_import_payment_methods(), true)) {
            $errors[] = 'Payment Method must be one of: ' . implode(', ', sale_import_payment_methods()) . '.';
        }

        $customerName = trim((string) $row['customer_name']);
        $customer = $customerName === '' ? null : ($customers[sale_import_key($customerName)] ?? null);
        if ($customerName !== '' && $customer === null) {
            $errors[] = 'No customer is named ' . $customerName . '.';
        }

        $discount = (string) $row['discount_amount'];
        if ($discount !== '' && !sale_import_is_decimal($discount)) {
            $errors[] = 'Sale Discount must be a number.';
        }

        // Wholesale is sold by the purchase unit, so the product has to have one and a
        // price for it; a whole number, because half a box is not a box.
        if ($errors === [] && $mode === 'wholesale') {
            if ((float) $product['wholesale_price'] <= 0 || (float) $product['units_per_purchase'] <= 0) {
                $errors[] = $product['name'] . ' is not set up for wholesale.';
            } elseif (floor((float) $quantity) !== (float) $quantity) {
                $errors[] = 'Wholesale quantity must be a whole number.';
            }
        }

        $reported[] = [
            'line' => $row['line'],
            'receipt_no' => $receipt,
            'sale_date' => (string) $row['sale_date'],
            'product_code' => (string) $row['product_code'],
            'product_name' => $product['name'] ?? '',
            'quantity' => $quantity,
            'unit_price' => $price,
            'sale_mode' => $mode,
            'errors' => $errors,
        ];

        if ($errors !== []) {
            continue;
        }

        $groups[$receipt][] = [
            'line' => $row['line'],
            'sold_at' => $soldAt,
            'product' => $product,
            'quantity' => (float) $quantity,
            'unit_price' => (float) $price,
            'sale_mode' => $mode,
            'payment_method' => $payment,
            'customer' => $customer,
            'customer_name' => $customerName,
            'discount' => $discount,
        ];
    }

    $sales = sale_import_group_receipts($groups, $reported);

    $failed = 0;
    foreach ($reported as $row) {
        $failed += $row['errors'] === [] ? 0 : 1;
    }

    return [
        'valid' => $failed === 0 && $fileErrors === [] && $sales !== [],
        'file_errors' => $fileErrors,
        'summary' => [
            'rows' => count($reported),
            'invalid' => $failed,
            'sales' => count($sales),
            'total_amount' => array_sum(array_column($sales, 'total_amount')),
        ],
        'rows' => $reported,
        'sales' => $sales,
    ];
}

/**
 * Turns lines that share a receipt number into one sale, and refuses the ones that
 * disagree with themselves.
 *
 * Date, payment method, customer and discount belong to the sale, so two rows of one
 * receipt claiming different ones is not a sale this can record - and guessing which
 * row is right would put a number in the books that nobody wrote.
 */
function sale_import_group_receipts(array $groups, array &$reported): array
{
    $byLine = [];
    foreach ($reported as $index => $row) {
        $byLine[$row['line']] = $index;
    }
    $fail = static function (array $lines, string $message) use (&$reported, $byLine): void {
        foreach ($lines as $line) {
            if (isset($byLine[$line])) {
                $reported[$byLine[$line]]['errors'][] = $message;
            }
        }
    };

    $sales = [];
    foreach ($groups as $receipt => $items) {
        $lines = array_column($items, 'line');

        // One distinct value per field, ignoring the cells left empty.
        $stated = static function (string $field) use ($items): array {
            $values = [];
            foreach ($items as $item) {
                $value = (string) ($item[$field] ?? '');
                if ($value !== '') {
                    $values[$value] = true;
                }
            }
            return array_keys($values);
        };

        $fields = [
            'Sale Date' => $stated('sold_at'),
            'Payment Method' => $stated('payment_method'),
            'Customer Name' => $stated('customer_name'),
            'Sale Discount' => $stated('discount'),
        ];
        $disagrees = array_keys(array_filter($fields, static fn (array $v): bool => count($v) > 1));
        if ($disagrees !== []) {
            $fail($lines, 'Rows sharing receipt ' . $receipt . ' disagree on: '
                . implode(', ', $disagrees) . '.');
            continue;
        }

        if ($fields['Sale Date'] === []) {
            $fail($lines, 'Receipt ' . $receipt . ' has no Sale Date on any of its rows.');
            continue;
        }

        $soldAt = $fields['Sale Date'][0];
        $payment = $fields['Payment Method'][0] ?? 'cash';
        $customerName = $fields['Customer Name'][0] ?? '';
        $discount = (float) ($fields['Sale Discount'][0] ?? 0);
        $customer = null;
        foreach ($items as $item) {
            if ($item['customer_name'] === $customerName && $item['customer'] !== null) {
                $customer = $item['customer'];
                break;
            }
        }

        $subtotal = 0.0;
        $hasWholesale = false;
        foreach ($items as $item) {
            $subtotal += round($item['quantity'] * $item['unit_price'], 2);
            $hasWholesale = $hasWholesale || $item['sale_mode'] === 'wholesale';
        }
        $subtotal = round($subtotal, 2);

        // The same rule the counter follows: a customer is a wholesale customer, so a
        // sale with nothing wholesale in it is a walk-in and carries no name.
        if ($customerName !== '' && !$hasWholesale) {
            $fail($lines, 'Receipt ' . $receipt . ' has no wholesale line, so it cannot carry a customer.');
            continue;
        }
        if ($discount > $subtotal) {
            $fail($lines, 'The discount on receipt ' . $receipt . ' is larger than the sale.');
            continue;
        }

        $sales[] = [
            'receipt_no' => (string) $receipt,
            'sold_at' => $soldAt,
            'payment_method' => $payment,
            'customer' => $customer,
            'subtotal_amount' => $subtotal,
            'discount_amount' => round($discount, 2),
            'total_amount' => round($subtotal - $discount, 2),
            'items' => $items,
        ];
    }

    return $sales;
}

function sale_import_load_products(PDO $pdo, array $rows): array
{
    $codes = array_values(array_unique(array_filter(array_map(
        static fn (array $row): string => sale_import_key((string) ($row['product_code'] ?? '')),
        $rows
    ))));
    if ($codes === []) {
        return [];
    }

    $slots = implode(',', array_fill(0, count($codes), '?'));
    $statement = $pdo->prepare(
        "SELECT id, product_code, name, purchase_unit, selling_unit, units_per_purchase,
                price, wholesale_price, cost_per_selling_unit
         FROM products
         WHERE LOWER(product_code) IN ($slots) AND is_archived = 0 AND is_deleted = 0"
    );
    $statement->execute($codes);

    $found = [];
    foreach ($statement->fetchAll() as $product) {
        $found[sale_import_key((string) $product['product_code'])] = $product;
    }

    return $found;
}

function sale_import_load_customers(PDO $pdo, array $rows): array
{
    $names = array_values(array_unique(array_filter(array_map(
        static fn (array $row): string => sale_import_key((string) ($row['customer_name'] ?? '')),
        $rows
    ))));
    if ($names === []) {
        return [];
    }

    $slots = implode(',', array_fill(0, count($names), '?'));
    $statement = $pdo->prepare("SELECT id, name FROM customers WHERE LOWER(name) IN ($slots)");
    $statement->execute($names);

    $found = [];
    foreach ($statement->fetchAll() as $customer) {
        $found[sale_import_key((string) $customer['name'])] = $customer;
    }

    return $found;
}

/** Receipt numbers the books already hold, so the same file cannot be imported twice. */
function sale_import_existing_receipts(PDO $pdo, array $rows): array
{
    $receipts = array_values(array_unique(array_filter(array_map(
        static fn (array $row): string => sale_import_key((string) ($row['receipt_no'] ?? '')),
        $rows
    ))));
    if ($receipts === []) {
        return [];
    }

    $slots = implode(',', array_fill(0, count($receipts), '?'));
    $statement = $pdo->prepare("SELECT receipt_no FROM sales WHERE LOWER(receipt_no) IN ($slots)");
    $statement->execute($receipts);

    $taken = [];
    foreach ($statement->fetchAll(PDO::FETCH_COLUMN) as $receipt) {
        $taken[sale_import_key((string) $receipt)] = true;
    }

    return $taken;
}

/**
 * Writes the sales a validated file describes, and returns the batch they belong to.
 *
 * It lives here rather than in the endpoint so the test drives the same code the
 * button does. A test that reimplements the writing proves the reimplementation
 * works, which is not the question anyone is asking.
 *
 * The caller owns the transaction: validation and writing have to be one unit, or a
 * receipt number taken in between turns into a unique-key error halfway through.
 *
 * No stock moves and no stock movement is recorded. These are records of trade
 * already done; the shelf count already reflects them.
 */
function sale_import_write(PDO $pdo, array $sales, string $filename, array $user): int
{
    $dates = array_column($sales, 'sold_at');
    $itemCount = 0;
    foreach ($sales as $sale) {
        $itemCount += count($sale['items']);
    }

    $batch = $pdo->prepare(
        'INSERT INTO sale_imports (
            filename, sale_count, item_count, total_amount, earliest_sale_date, latest_sale_date,
            imported_by, imported_by_name
        ) VALUES (
            :filename, :sale_count, :item_count, :total_amount, :earliest, :latest, :by, :by_name
        )'
    );
    $batch->execute([
        'filename' => $filename,
        'sale_count' => count($sales),
        'item_count' => $itemCount,
        'total_amount' => number_format(array_sum(array_column($sales, 'total_amount')), 2, '.', ''),
        'earliest' => $dates === [] ? null : min($dates),
        'latest' => $dates === [] ? null : max($dates),
        'by' => (int) ($user['id'] ?? 0) ?: null,
        'by_name' => (string) ($user['full_name'] ?: ($user['username'] ?? 'Manager')),
    ]);
    $batchId = (int) $pdo->lastInsertId();

    $insertSale = $pdo->prepare(
        'INSERT INTO sales (
            receipt_no, cashier_id, customer_id, subtotal_amount, discount_type, discount_value,
            discount_amount, discount_reason, total_amount, payment_method, cash_received,
            change_amount, sale_date, import_batch_id
        ) VALUES (
            :receipt_no, NULL, :customer_id, :subtotal_amount, :discount_type, :discount_value,
            :discount_amount, :discount_reason, :total_amount, :payment_method, :cash_received,
            0, :sale_date, :batch_id
        )'
    );
    $insertItem = $pdo->prepare(
        'INSERT INTO sale_items (
            sale_id, product_id, product_code, product_name, quantity, sale_mode, conversion_factor,
            stock_quantity, stock_unit, selling_unit, selling_price, subtotal, discount_amount,
            net_subtotal, cost_per_unit_snapshot
        ) VALUES (
            :sale_id, :product_id, :product_code, :product_name, :quantity, :sale_mode, :conversion_factor,
            :stock_quantity, :stock_unit, :selling_unit, :selling_price, :subtotal, :discount_amount,
            :net_subtotal, :cost_per_unit_snapshot
        )'
    );

    foreach ($sales as $sale) {
        $hasDiscount = $sale['discount_amount'] > 0;
        $insertSale->execute([
            'receipt_no' => $sale['receipt_no'],
            // Nobody at this counter rang these up, and naming whoever imported them
            // would put a cashier on a sale they did not make.
            'customer_id' => $sale['customer']['id'] ?? null,
            'subtotal_amount' => number_format($sale['subtotal_amount'], 2, '.', ''),
            'discount_type' => $hasDiscount ? 'fixed' : 'none',
            'discount_value' => number_format($sale['discount_amount'], 2, '.', ''),
            'discount_amount' => number_format($sale['discount_amount'], 2, '.', ''),
            'discount_reason' => $hasDiscount ? 'Imported from past records' : null,
            'total_amount' => number_format($sale['total_amount'], 2, '.', ''),
            'payment_method' => $sale['payment_method'],
            // What the sale settled for. A record from a book has no change written
            // beside it, and inventing one would be inventing a number.
            'cash_received' => number_format($sale['total_amount'], 2, '.', ''),
            'sale_date' => $sale['sold_at'],
            'batch_id' => $batchId,
        ]);
        $saleId = (int) $pdo->lastInsertId();

        // The sale's discount is spread across its lines in proportion to what each
        // line contributed, the shape the counter writes, so a report reading
        // net_subtotal per line agrees with the sale's own total.
        $spread = 0.0;
        $lastIndex = count($sale['items']) - 1;
        foreach ($sale['items'] as $index => $item) {
            $product = $item['product'];
            $wholesale = $item['sale_mode'] === 'wholesale';
            $conversion = $wholesale ? (float) $product['units_per_purchase'] : 1.0;
            $subtotal = round($item['quantity'] * $item['unit_price'], 2);
            $share = $sale['subtotal_amount'] > 0
                ? round($sale['discount_amount'] * ($subtotal / $sale['subtotal_amount']), 2)
                : 0.0;
            // The last line absorbs the rounding, or the shares do not add up to the
            // discount the sale claims.
            if ($index === $lastIndex) {
                $share = round($sale['discount_amount'] - $spread, 2);
            }
            $spread += $share;

            $insertItem->execute([
                'sale_id' => $saleId,
                'product_id' => (int) $product['id'],
                'product_code' => (string) $product['product_code'],
                'product_name' => (string) $product['name'],
                'quantity' => number_format($item['quantity'], 2, '.', ''),
                'sale_mode' => $item['sale_mode'],
                'conversion_factor' => number_format($conversion, 2, '.', ''),
                // Recorded, not applied: what the line took off the shelf on the day it
                // happened, which reports read and stock does not.
                'stock_quantity' => number_format(round($item['quantity'] * $conversion, 2), 2, '.', ''),
                'stock_unit' => $product['selling_unit'] ?: null,
                'selling_unit' => $wholesale
                    ? ($product['purchase_unit'] ?: 'unit')
                    : ($product['selling_unit'] ?: 'unit'),
                'selling_price' => number_format($item['unit_price'], 2, '.', ''),
                'subtotal' => number_format($subtotal, 2, '.', ''),
                'discount_amount' => number_format($share, 2, '.', ''),
                'net_subtotal' => number_format(round($subtotal - $share, 2), 2, '.', ''),
                'cost_per_unit_snapshot' => number_format(
                    round((float) $product['cost_per_selling_unit'] * $conversion, 2), 2, '.', ''
                ),
            ]);
        }
    }

    return $batchId;
}

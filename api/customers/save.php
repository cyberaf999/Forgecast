<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../config/validation.php';
require_once __DIR__ . '/../activity/helpers.php';
require_once __DIR__ . '/helpers.php';

require_method('POST');
$user = require_auth('manager');

$data = request_data();

$id = (int) ($data['id'] ?? 0);
$name = trim((string) ($data['name'] ?? ''));
$customerType = strtoupper(trim((string) ($data['customer_type'] ?? 'REGULAR')));
$contactPerson = trim((string) ($data['contact_person'] ?? ''));
$contactNumber = trim((string) ($data['contact_number'] ?? ''));
$email = validation_normalise_email((string) ($data['email'] ?? ''));
$address = trim((string) ($data['address'] ?? ''));
$notes = trim((string) ($data['notes'] ?? ''));

if ($name === '') {
    json_response(['success' => false, 'message' => 'Customer name is required.'], 422);
}

// A name that is one character is a slip, not a name; the cashier searches by this.
if (mb_strlen($name) < 2) {
    json_response(['success' => false, 'message' => 'Customer name must be at least 2 characters.'], 422);
}

if (!validation_is_name($name)) {
    json_response([
        'success' => false,
        'message' => "Customer name must contain a letter or number, and may only use letters, numbers, spaces and & . , ' ( ) / -",
    ], 422);
}

if ($contactPerson !== '' && !validation_is_name($contactPerson)) {
    json_response([
        'success' => false,
        'message' => "Contact person must contain a letter or number, and may only use letters, numbers, spaces and & . , ' ( ) / -",
    ], 422);
}

if (!in_array($customerType, CUSTOMER_TYPES, true)) {
    json_response(['success' => false, 'message' => 'Please choose a valid customer type.'], 422);
}

$lengthLimits = [
    [$name, 150, 'Customer name'],
    [$contactPerson, 100, 'Contact person'],
    [$contactNumber, 30, 'Phone number'],
    [$email, 150, 'Email'],
    [$address, 255, 'Address'],
    [$notes, 255, 'Notes'],
];
foreach ($lengthLimits as [$value, $limit, $label]) {
    if (mb_strlen($value) > $limit) {
        json_response(['success' => false, 'message' => "{$label} must not exceed {$limit} characters."], 422);
    }
}

// The same eleven digits the rest of the system asks for, but spaces, dashes and
// brackets may be typed around them: this is written down at a counter.
if ($contactNumber !== '' && !validation_is_phone($contactNumber)) {
    json_response([
        'success' => false,
        'message' => 'Phone number must contain exactly 11 digits, for example 0917 123 4567.',
    ], 422);
}

if ($email !== '' && !validation_is_email($email)) {
    json_response(['success' => false, 'message' => 'Please enter a valid email address.'], 422);
}

if ($address !== '' && !validation_is_address($address)) {
    json_response(['success' => false, 'message' => "Address may only use letters, numbers, spaces and & . , # ' ( ) / -"], 422);
}

if ($notes !== '' && !validation_is_note($notes)) {
    json_response(['success' => false, 'message' => 'Notes may not contain emoji or control characters.'], 422);
}

// Names are not unique (two people can share one), so the phone number is what
// flags a customer entered twice.
$phoneDigits = customer_phone_digits($contactNumber);
if ($phoneDigits !== '') {
    $duplicate = db()->prepare(
        "SELECT id, name FROM customers
         WHERE REGEXP_REPLACE(contact_number, '[^0-9]', '') = :digits
           AND id <> :id
         LIMIT 1"
    );
    $duplicate->execute(['digits' => $phoneDigits, 'id' => $id]);
    $existingOwner = $duplicate->fetch();

    if ($existingOwner) {
        json_response([
            'success' => false,
            'message' => 'This phone number already belongs to ' . $existingOwner['name'] . '.',
        ], 409);
    }
}

$values = [
    'name' => $name,
    'customer_type' => $customerType,
    'contact_person' => $contactPerson === '' ? null : $contactPerson,
    'contact_number' => $contactNumber === '' ? null : $contactNumber,
    'email' => $email === '' ? null : $email,
    'address' => $address === '' ? null : $address,
    'notes' => $notes === '' ? null : $notes,
];

try {
    db()->beginTransaction();

    if ($id > 0) {
        $existingStatement = db()->prepare(
            'SELECT id, name, customer_type, contact_person, contact_number, email, address, notes
             FROM customers WHERE id = :id LIMIT 1'
        );
        $existingStatement->execute(['id' => $id]);
        $existing = $existingStatement->fetch();

        if (!$existing) {
            db()->rollBack();
            json_response(['success' => false, 'message' => 'Customer not found.'], 404);
        }

        $statement = db()->prepare(
            'UPDATE customers
             SET name = :name,
                 customer_type = :customer_type,
                 contact_person = :contact_person,
                 contact_number = :contact_number,
                 email = :email,
                 address = :address,
                 notes = :notes
             WHERE id = :id'
        );
        $statement->execute($values + ['id' => $id]);

        $customerId = $id;
        $message = 'Customer updated successfully.';
        $activityType = 'UPDATE';
        $activityAction = 'Updated customer';
        $oldValue = json_encode($existing, JSON_UNESCAPED_UNICODE);
    } else {
        $statement = db()->prepare(
            'INSERT INTO customers (name, customer_type, contact_person, contact_number, email, address, notes, created_by)
             VALUES (:name, :customer_type, :contact_person, :contact_number, :email, :address, :notes, :created_by)'
        );
        $statement->execute($values + ['created_by' => (int) $user['id']]);

        $customerId = (int) db()->lastInsertId();
        $message = 'Customer added successfully.';
        $activityType = 'CREATE';
        $activityAction = 'Added customer';
        $oldValue = null;
    }

    log_activity(
        $user,
        'customers',
        $activityType,
        $activityAction,
        $name,
        $oldValue,
        json_encode(['id' => $customerId] + $values, JSON_UNESCAPED_UNICODE)
    );

    db()->commit();

    json_response([
        'success' => true,
        'message' => $message,
        'customer_id' => $customerId,
    ]);
} catch (Throwable $exception) {
    forgecast_log('unhandled endpoint error', $exception);
    if (db()->inTransaction()) {
        db()->rollBack();
    }

    json_response(['success' => false, 'message' => 'Failed to save customer.'], 500);
}

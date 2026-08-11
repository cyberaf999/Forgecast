<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../activity/helpers.php';

require_method('POST');
$user = require_auth('admin');

$data = request_data();

$id = (int) ($data['id'] ?? 0);
$name = trim((string) ($data['name'] ?? ''));
$contactPerson = trim((string) ($data['contact_person'] ?? ''));
$contactNumber = trim((string) ($data['contact_number'] ?? ''));
$email = trim((string) ($data['email'] ?? ''));
$address = trim((string) ($data['address'] ?? ''));
$notes = trim((string) ($data['notes'] ?? ''));

if ($name === '') {
    json_response([
        'success' => false,
        'message' => 'Supplier name is required.',
    ], 422);
}

if ($email !== '' && !filter_var($email, FILTER_VALIDATE_EMAIL)) {
    json_response([
        'success' => false,
        'message' => 'Please enter a valid email address.',
    ], 422);
}

$duplicateStatement = db()->prepare(
    'SELECT id FROM suppliers WHERE LOWER(name) = LOWER(:name) AND id <> :id LIMIT 1'
);
$duplicateStatement->execute([
    'name' => $name,
    'id' => $id,
]);

if ($duplicateStatement->fetch()) {
    json_response([
        'success' => false,
        'message' => 'Supplier name already exists.',
    ], 409);
}

try {
    db()->beginTransaction();

    if ($id > 0) {
        $existingStatement = db()->prepare('SELECT id, name, contact_person, contact_number, email, address, notes FROM suppliers WHERE id = :id LIMIT 1');
        $existingStatement->execute(['id' => $id]);
        $existing = $existingStatement->fetch();

        if (!$existing) {
            db()->rollBack();
            json_response([
                'success' => false,
                'message' => 'Supplier not found.',
            ], 404);
        }

        $statement = db()->prepare(
            'UPDATE suppliers
             SET name = :name,
                 contact_person = :contact_person,
                 contact_number = :contact_number,
                 email = :email,
                 address = :address,
                 notes = :notes
             WHERE id = :id'
        );
        $statement->execute([
            'name' => $name,
            'contact_person' => $contactPerson === '' ? null : $contactPerson,
            'contact_number' => $contactNumber === '' ? null : $contactNumber,
            'email' => $email === '' ? null : $email,
            'address' => $address === '' ? null : $address,
            'notes' => $notes === '' ? null : $notes,
            'id' => $id,
        ]);

        $syncItems = db()->prepare(
            'UPDATE products SET supplier = :name WHERE supplier_id = :id OR LOWER(supplier) = LOWER(:old_name)'
        );
        $syncItems->execute([
            'name' => $name,
            'id' => $id,
            'old_name' => (string) $existing['name'],
        ]);

        $message = 'Supplier updated successfully.';
        $supplierId = $id;
        $activityType = 'UPDATE';
        $activityAction = 'Updated supplier';
        $oldValue = json_encode($existing, JSON_UNESCAPED_UNICODE);
    } else {
        $statement = db()->prepare(
            'INSERT INTO suppliers (name, contact_person, contact_number, email, address, notes)
             VALUES (:name, :contact_person, :contact_number, :email, :address, :notes)'
        );
        $statement->execute([
            'name' => $name,
            'contact_person' => $contactPerson === '' ? null : $contactPerson,
            'contact_number' => $contactNumber === '' ? null : $contactNumber,
            'email' => $email === '' ? null : $email,
            'address' => $address === '' ? null : $address,
            'notes' => $notes === '' ? null : $notes,
        ]);

        $supplierId = (int) db()->lastInsertId();
        $message = 'Supplier added successfully.';
        $activityType = 'CREATE';
        $activityAction = 'Added supplier';
        $oldValue = null;
    }

    log_activity(
        $user,
        'suppliers',
        $activityType,
        $activityAction,
        $name,
        $oldValue,
        json_encode([
            'id' => $supplierId,
            'name' => $name,
            'contact_person' => $contactPerson === '' ? null : $contactPerson,
            'contact_number' => $contactNumber === '' ? null : $contactNumber,
            'email' => $email === '' ? null : $email,
            'address' => $address === '' ? null : $address,
            'notes' => $notes === '' ? null : $notes,
        ], JSON_UNESCAPED_UNICODE)
    );

    db()->commit();

    json_response([
        'success' => true,
        'message' => $message,
        'supplier_id' => $supplierId,
    ]);
} catch (Throwable $exception) {
    error_log('FORGECAST error: ' . $exception->getMessage());
    if (db()->inTransaction()) {
        db()->rollBack();
    }

    json_response([
        'success' => false,
        'message' => 'Failed to save supplier.',
    ], 500);
}

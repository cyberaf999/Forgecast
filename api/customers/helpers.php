<?php

declare(strict_types=1);

const CUSTOMER_TYPES = ['REGULAR', 'CONTRACTOR'];

/**
 * Digits only, so "0917 123 4567" and "0917-123-4567" are recognised as the
 * same number when checking for a customer entered twice.
 */
function customer_phone_digits(string $contactNumber): string
{
    return preg_replace('/[^0-9]/', '', $contactNumber) ?? '';
}

function customer_payload(array $row): array
{
    return [
        'id' => (int) $row['id'],
        'name' => (string) $row['name'],
        'customer_type' => (string) $row['customer_type'],
        'contact_person' => (string) ($row['contact_person'] ?? ''),
        'contact_number' => (string) ($row['contact_number'] ?? ''),
        'email' => (string) ($row['email'] ?? ''),
        'address' => (string) ($row['address'] ?? ''),
        'notes' => (string) ($row['notes'] ?? ''),
        'is_archived' => (int) ($row['is_archived'] ?? 0) === 1,
    ];
}

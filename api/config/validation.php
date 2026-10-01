<?php

declare(strict_types=1);

/**
 * The rules the shop's own forms already agreed on, in one place.
 *
 * These were written out by hand in api/settings/update.php and
 * api/users/create_cashier.php, and nowhere else - so a customer could be saved
 * under a name no other form would have taken. The definitions here are the ones
 * those files use; the endpoints that still carry their own copies can be moved
 * onto these when someone is next in them.
 *
 * What the rules are for: a name reaches a printed receipt, an export and a search
 * box. A string of emoji reads as nothing on a receipt, cannot be searched for, and
 * in this database's collation matches every other emoji (see api/activity/list.php).
 * So a name has to carry at least one letter or digit, and may hold only the marks a
 * business name actually uses.
 */

/** Letters, marks, digits, and the punctuation a name or a business name uses. */
const VALIDATION_NAME_PATTERN = "/^[\\p{L}\\p{M}\\p{N} &.,'()\\/-]+$/u";

/** The same, plus the hash a street address needs. */
const VALIDATION_ADDRESS_PATTERN = "/^[\\p{L}\\p{M}\\p{N} &.,'#()\\/-]+$/u";

/** Free text: wider punctuation, still no emoji and no control characters. */
const VALIDATION_NOTE_PATTERN = "/^[\\p{L}\\p{M}\\p{N} &.,'#()\\/:;+@%!?\"-]+$/u";

/** What may be typed into a phone field before the digits are counted. */
const VALIDATION_PHONE_CHARACTERS = '/^[0-9+()\- ]+$/';

/** Philippine mobile and landline numbers are written as eleven digits here. */
const VALIDATION_PHONE_DIGITS = 11;

/**
 * True when the value reads as a name: it carries something to read, and nothing
 * that a receipt or an export cannot print.
 */
function validation_is_name(string $value): bool
{
    return $value !== ''
        && preg_match('/[\p{L}\p{N}]/u', $value) === 1
        && preg_match(VALIDATION_NAME_PATTERN, $value) === 1;
}

function validation_is_address(string $value): bool
{
    return preg_match(VALIDATION_ADDRESS_PATTERN, $value) === 1;
}

function validation_is_note(string $value): bool
{
    return preg_match(VALIDATION_NOTE_PATTERN, $value) === 1;
}

/**
 * A phone number as written at a counter: spaces, dashes and brackets are allowed
 * while it is typed, and what is counted is the digits underneath. "+++" and "()"
 * pass the character rule and have no number in them, which is why the count is the
 * test and not the pattern.
 */
function validation_is_phone(string $value): bool
{
    return preg_match(VALIDATION_PHONE_CHARACTERS, $value) === 1
        && strlen(preg_replace('/\D/', '', $value) ?? '') === VALIDATION_PHONE_DIGITS;
}

/** An email, lowercased the way the rest of the system stores them. */
function validation_normalise_email(string $value): string
{
    return strtolower(trim($value));
}

function validation_is_email(string $value): bool
{
    return filter_var($value, FILTER_VALIDATE_EMAIL) !== false && mb_strlen($value) <= 150;
}

/**
 * Whether a unit can be split, and what step it moves in.
 *
 * A quarter of a metre of wire, a kilo and a half of nails, two and a half litres of
 * paint - all real. A quarter of a sheet of yero is not: it is one sheet or two, and
 * an order that says 1.25 has to be a mistake someone made on a keyboard. The
 * difference is the unit, not the product, so the unit is what decides.
 *
 * Both dashboards read the same list from JS/shared.js. This is the copy that
 * matters: the browser's version saves a round trip, this one decides.
 */
const VALIDATION_DIVISIBLE_UNITS = [
    'meter', 'metre', 'm', 'centimeter', 'centimetre', 'cm', 'millimeter', 'millimetre', 'mm',
    'square meter', 'square metre', 'sq m', 'sqm', 'cubic meter', 'cubic metre', 'cu m', 'cbm',
    'foot', 'feet', 'ft', 'inch', 'inches', 'yard', 'yd',
    'kilogram', 'kilo', 'kg', 'gram', 'g', 'ton', 'tonne', 'pound', 'lb', 'lbs',
    'liter', 'litre', 'l', 'milliliter', 'millilitre', 'ml', 'gallon', 'gal',
];

/** The smallest part of a unit this shop deals in. */
const VALIDATION_DIVISIBLE_STEP = 0.25;

function validation_unit_is_divisible(?string $unit): bool
{
    return in_array(strtolower(trim((string) $unit)), VALIDATION_DIVISIBLE_UNITS, true);
}

/**
 * Refuses a quantity the unit cannot be broken into.
 *
 * Returns null when the quantity is fine, or the sentence to show when it is not.
 * It does not answer for itself, because the callers phrase the rest of their
 * refusals differently and a helper that echoed straight to the browser would fix
 * that for them.
 */
function validation_quantity_problem(float $quantity, ?string $unit): ?string
{
    $name = trim((string) $unit) ?: 'unit';
    if (!validation_unit_is_divisible($unit)) {
        return floor($quantity) === $quantity
            ? null
            : sprintf('%s is counted, not measured, so the quantity has to be a whole number.', $name);
    }

    // A quarter is as fine as the counter and the stock forms go.
    $steps = $quantity / VALIDATION_DIVISIBLE_STEP;
    if (abs($steps - round($steps)) > 0.0001) {
        return sprintf('%s is measured in quarters, so 0.25, 0.5 and 0.75 are the parts allowed.', $name);
    }

    return null;
}

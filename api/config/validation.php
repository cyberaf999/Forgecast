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

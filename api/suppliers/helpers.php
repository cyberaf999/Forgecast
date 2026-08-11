<?php

declare(strict_types=1);

function find_or_create_supplier_id(string $supplier): int
{
    $name = trim($supplier);
    if ($name === '') {
        return 0;
    }

    $insert = db()->prepare('INSERT IGNORE INTO suppliers (name) VALUES (:name)');
    $insert->execute(['name' => $name]);

    $statement = db()->prepare('SELECT id FROM suppliers WHERE LOWER(name) = LOWER(:name) LIMIT 1');
    $statement->execute(['name' => $name]);
    $id = $statement->fetchColumn();

    if ($id === false) {
        throw new RuntimeException('Unable to resolve supplier.');
    }

    return (int) $id;
}

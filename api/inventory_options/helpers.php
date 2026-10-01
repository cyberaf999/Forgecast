<?php

declare(strict_types=1);

function inventory_option_defaults(): array
{
    return [
        'category' => [
            'Abrasives', 'Adhesives & Sealants', 'Adhesives & Tapes', 'Construction Materials',
            'Construction Materials (Rebar/Size Spec)', 'Door & Security Hardware',
            'Door & Window Hardware', 'Doors & Windows', 'Electrical', 'Electrical Supplies',
            'Fasteners & Anchors', 'Fasteners & Hardware', 'Hand Tools', 'Hand Tools & Accessories',
            'Hardware', 'Lumber / Boards', 'Lumber / Wood', 'Masonry / Layout Tools',
            'Packaging Supplies', 'Paint & Finishing', 'Paint Accessories', 'Paints & Chemicals',
            'Paints & Coatings', 'Plumbing', 'Plumbing Accessories', 'Plumbing Fixtures',
            'PPR Plumbing', 'PVC / Building Materials', 'PVC / Plumbing', 'Roofing Materials',
            'Rope & Ties', 'Screen & Mesh', 'Steel / Metal', 'Tiles & Finishing', 'Tools',
            'Welding Supplies', 'Delivery Income',
        ],
        'unit' => [
            'Piece', 'Box', 'Set', 'Pack', 'Roll', 'Meter', 'Foot', 'Kilogram', 'Gram', 'Liter',
            'Gallon', 'Pair', 'Tube', 'Sheet', 'Can', 'Bottle', 'Bundle', 'Bag', 'Sack', 'Cubic Meter',
        ],
    ];
}

function seed_inventory_options(PDO $pdo): void
{
    // Only a store that has no list yet gets the starting one. Seeding on every
    // request put a renamed default straight back as a second, empty row.
    $counts = $pdo->query('SELECT option_type, COUNT(*) FROM inventory_options GROUP BY option_type')
        ->fetchAll(PDO::FETCH_KEY_PAIR);

    $stmt = $pdo->prepare('INSERT IGNORE INTO inventory_options (option_type, name) VALUES (:option_type, :name)');

    foreach (inventory_option_defaults() as $type => $names) {
        if ((int) ($counts[$type] ?? 0) > 0) {
            continue;
        }

        foreach ($names as $name) {
            $stmt->execute([
                ':option_type' => $type,
                ':name' => $name,
            ]);
        }
    }
}

function normalize_inventory_option_type(string $type): string
{
    $type = strtolower(trim($type));
    return in_array($type, ['category', 'unit'], true) ? $type : '';
}

function inventory_option_usage_count(PDO $pdo, string $type, string $name): int
{
    if ($type === 'category') {
        $stmt = $pdo->prepare('SELECT COUNT(*) FROM products WHERE category = :name AND is_deleted = 0');
        $stmt->execute([':name' => $name]);
        return (int) $stmt->fetchColumn();
    }

    if ($type === 'unit') {
        $stmt = $pdo->prepare('SELECT COUNT(*) FROM products WHERE is_deleted = 0 AND (purchase_unit = :name OR selling_unit = :name)');
        $stmt->execute([':name' => $name]);
        return (int) $stmt->fetchColumn();
    }

    return 0;
}

/**
 * Carries a rename to the products holding the old name, and reports how many it
 * moved so the screen knows whether its catalogue is now a page behind.
 */
function rename_inventory_option_usage(PDO $pdo, string $type, string $oldName, string $newName): int
{
    if ($oldName === $newName) {
        return 0;
    }

    if ($type === 'category') {
        $statement = $pdo->prepare('UPDATE products SET category = :new_name WHERE category = :old_name');
        $statement->execute([
            'new_name' => $newName,
            'old_name' => $oldName,
        ]);
        return $statement->rowCount();
    }

    if ($type === 'unit') {
        $statement = $pdo->prepare(
            'UPDATE products
             SET purchase_unit = CASE WHEN purchase_unit = :purchase_old_name THEN :purchase_new_name ELSE purchase_unit END,
                 selling_unit = CASE WHEN selling_unit = :selling_old_name THEN :selling_new_name ELSE selling_unit END
             WHERE purchase_unit = :where_purchase_old_name OR selling_unit = :where_selling_old_name'
        );
        $statement->execute([
            'purchase_old_name' => $oldName,
            'purchase_new_name' => $newName,
            'selling_old_name' => $oldName,
            'selling_new_name' => $newName,
            'where_purchase_old_name' => $oldName,
            'where_selling_old_name' => $oldName,
        ]);
        return $statement->rowCount();
    }

    return 0;
}

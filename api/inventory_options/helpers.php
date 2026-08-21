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
    $stmt = $pdo->prepare('INSERT IGNORE INTO inventory_options (option_type, name) VALUES (:option_type, :name)');

    foreach (inventory_option_defaults() as $type => $names) {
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

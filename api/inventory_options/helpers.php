<?php
declare(strict_types=1);

function ensure_inventory_options_table(PDO $pdo): void
{
    $pdo->exec("CREATE TABLE IF NOT EXISTS inventory_options (
        id INT AUTO_INCREMENT PRIMARY KEY,
        option_type VARCHAR(20) NOT NULL,
        name VARCHAR(120) NOT NULL,
        is_active TINYINT(1) NOT NULL DEFAULT 1,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
        UNIQUE KEY unique_inventory_option (option_type, name)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4");
}

function inventory_option_defaults(): array
{
    return [
        'category' => [
            'Hand Tools', 'Power Tools', 'Electrical', 'Lighting', 'Plumbing', 'Pipes & Fittings',
            'Construction Materials', 'Fasteners', 'Paints', 'Adhesives', 'Safety', 'Measuring',
            'Cutting', 'Hardware Accessories', 'Door & Window', 'Furniture Hardware', 'Gardening',
            'Welding', 'Automotive', 'Cleaning', 'Storage', 'Lubricants',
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

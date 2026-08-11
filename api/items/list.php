<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

require_method('GET');
$user = require_auth();
$canViewCosts = in_array($user['role'] ?? '', ['admin', 'super_admin'], true);

$statement = db()->query(
    'SELECT id, product_code, name, category, purchase_unit, selling_unit, units_per_purchase, cost_per_purchase_unit, cost_per_selling_unit, price, stock, target_stock, critical_stock_level, supplier_id, supplier, barcode, created_at
     FROM products
     WHERE is_archived = 0
       AND is_deleted = 0
     ORDER BY name ASC'
);

$items = array_map(
    static function (array $item) use ($canViewCosts): array {
        $result = [
            'id' => (int) $item['id'],
            'product_code' => $item['product_code'],
            'name' => $item['name'],
            'category' => $item['category'],
            'purchase_unit' => $item['purchase_unit'],
            'selling_unit' => $item['selling_unit'],
            'units_per_purchase' => number_format((float) $item['units_per_purchase'], 2, '.', ''),
            'price' => number_format((float) $item['price'], 2, '.', ''),
            'stock' => number_format((float) $item['stock'], 2, '.', ''),
            'target_stock' => number_format((float) $item['target_stock'], 2, '.', ''),
            'critical_stock_level' => number_format((float) $item['critical_stock_level'], 2, '.', ''),
            'barcode' => $item['barcode'],
            'created_at' => $item['created_at'],
        ];
        if ($canViewCosts) {
            $result['cost_per_purchase_unit'] = number_format((float) $item['cost_per_purchase_unit'], 2, '.', '');
            $result['cost_per_selling_unit'] = number_format((float) $item['cost_per_selling_unit'], 2, '.', '');
            $result['supplier_id'] = $item['supplier_id'] !== null ? (int) $item['supplier_id'] : null;
            $result['supplier'] = $item['supplier'];
        }
        return $result;
    },
    $statement->fetchAll()
);

json_response([
    'success' => true,
    'items' => $items,
]);

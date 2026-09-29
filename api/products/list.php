<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

require_method('GET');
$user = require_auth();
$canViewCosts = ($user['role'] ?? '') === 'manager';
$requestedView = strtolower(trim((string) ($_GET['view'] ?? 'active')));
$view = $canViewCosts && in_array($requestedView, ['management', 'restock'], true)
    ? $requestedView
    : 'active';

$statusClause = match ($view) {
    'management' => 'is_deleted = 0',
    'restock' => 'is_archived = 0 AND is_deleted = 0',
    default => 'is_active = 1 AND is_archived = 0 AND is_deleted = 0',
};

$statement = db()->query(
    'SELECT id, product_code, name, category, purchase_unit, selling_unit, units_per_purchase, cost_per_purchase_unit, cost_per_selling_unit, price, wholesale_price, stock, target_stock, critical_stock_level, supplier_id, supplier, barcode, is_active, is_archived, archived_at, created_at
     FROM products
     WHERE ' . $statusClause . '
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
            'wholesale_price' => $item['wholesale_price'] !== null ? number_format((float) $item['wholesale_price'], 2, '.', '') : null,
            'stock' => number_format((float) $item['stock'], 2, '.', ''),
            'target_stock' => number_format((float) $item['target_stock'], 2, '.', ''),
            'critical_stock_level' => number_format((float) $item['critical_stock_level'], 2, '.', ''),
            'barcode' => $item['barcode'],
            'is_active' => (bool) $item['is_active'],
            'is_archived' => (bool) $item['is_archived'],
            'status' => (bool) $item['is_archived'] ? 'archived' : ((bool) $item['is_active'] ? 'active' : 'inactive'),
            'archived_at' => $item['archived_at'],
            'created_at' => $item['created_at'],
        ];
        if ($canViewCosts) {
            // Receiving raises a cost without touching the price, so a product can
            // end up selling for less than it costs. The page flags these; nothing
            // stops the sale, because the stock is already on the shelf.
            $unitCost = round((float) $item['cost_per_selling_unit'], 2);
            $purchaseCost = round((float) $item['cost_per_purchase_unit'], 2);
            $result['below_cost'] = $unitCost > 0 && round((float) $item['price'], 2) <= $unitCost;
            $result['wholesale_below_cost'] = $purchaseCost > 0 && $item['wholesale_price'] !== null
                && round((float) $item['wholesale_price'], 2) <= $purchaseCost;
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

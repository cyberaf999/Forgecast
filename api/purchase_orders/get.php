<?php

declare(strict_types=1);

require_once __DIR__ . '/helpers.php';
require_method('GET');
require_auth('manager');
$order = fetch_purchase_order((int) ($_GET['id'] ?? 0));
if (!$order) json_response(['success' => false, 'message' => 'Purchase order not found.'], 404);
json_response(['success' => true, 'order' => $order]);


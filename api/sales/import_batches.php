<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';

require_method('GET');
require_auth('manager');

// Each batch says whether it can still be taken back. A return written against an
// imported sale makes that sale part of a later record, so removing it would leave
// the return pointing at nothing - the row says so here rather than letting the
// delete fail after the person has already decided.
$statement = db()->query(
    'SELECT b.id, b.filename, b.sale_count, b.item_count, b.total_amount,
            b.earliest_sale_date, b.latest_sale_date, b.imported_by_name, b.created_at,
            (SELECT COUNT(*) FROM returns r
              JOIN sales s ON s.id = r.sale_id
             WHERE s.import_batch_id = b.id) AS return_count
       FROM sale_imports b
      ORDER BY b.created_at DESC, b.id DESC
      LIMIT 100'
);

$batches = [];
foreach ($statement->fetchAll() as $row) {
    $returns = (int) $row['return_count'];
    $batches[] = [
        'id' => (int) $row['id'],
        'filename' => (string) $row['filename'],
        'sale_count' => (int) $row['sale_count'],
        'item_count' => (int) $row['item_count'],
        'total_amount' => (string) $row['total_amount'],
        'earliest_sale_date' => $row['earliest_sale_date'],
        'latest_sale_date' => $row['latest_sale_date'],
        'imported_by_name' => (string) $row['imported_by_name'],
        'created_at' => $row['created_at'],
        'return_count' => $returns,
        'can_remove' => $returns === 0,
    ];
}

json_response(['success' => true, 'batches' => $batches]);

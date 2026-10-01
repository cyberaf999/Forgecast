<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/../activity/helpers.php';

require_method('POST');
$user = require_auth('manager');

/**
 * Takes a whole import back out.
 *
 * This is the only thing in the system that deletes a sale, and it is allowed
 * because an imported sale is a copy of a record kept elsewhere: the wrong file can
 * be removed and the right one brought in. A sale rung up at the counter has no
 * batch and cannot be reached from here.
 *
 * It refuses once a return has been written against any sale in the batch. That
 * return is a record of its own, made after the import and pointing at it, so
 * removing the sale underneath would either destroy the return or orphan it. The
 * person is told which, rather than being handed a foreign-key error.
 *
 * No stock moves, for the same reason the import moved none.
 */
$data = request_data();
$batchId = (int) ($data['id'] ?? 0);
if ($batchId <= 0) {
    json_response(['success' => false, 'message' => 'Choose an import to remove.'], 422);
}

$pdo = db();
$pdo->beginTransaction();

try {
    $batch = $pdo->prepare('SELECT * FROM sale_imports WHERE id = :id LIMIT 1 FOR UPDATE');
    $batch->execute(['id' => $batchId]);
    $found = $batch->fetch();
    if (!$found) {
        $pdo->rollBack();
        json_response(['success' => false, 'message' => 'That import has already been removed.'], 404);
    }

    $returns = $pdo->prepare(
        'SELECT COUNT(*) FROM returns r JOIN sales s ON s.id = r.sale_id WHERE s.import_batch_id = :id'
    );
    $returns->execute(['id' => $batchId]);
    $returnCount = (int) $returns->fetchColumn();
    if ($returnCount > 0) {
        $pdo->rollBack();
        json_response([
            'success' => false,
            'message' => $returnCount === 1
                ? 'A return has been recorded against one of these sales, so the import can no longer be removed.'
                : "Returns have been recorded against {$returnCount} of these sales, so the import can no longer be removed.",
        ], 409);
    }

    // Items first: they point at the sales.
    $items = $pdo->prepare(
        'DELETE FROM sale_items WHERE sale_id IN (SELECT id FROM sales WHERE import_batch_id = :id)'
    );
    $items->execute(['id' => $batchId]);

    $sales = $pdo->prepare('DELETE FROM sales WHERE import_batch_id = :id');
    $sales->execute(['id' => $batchId]);
    $removed = $sales->rowCount();

    $pdo->prepare('DELETE FROM sale_imports WHERE id = :id')->execute(['id' => $batchId]);

    log_activity($user, 'sales', 'DELETE', 'Removed an imported batch of sales', sprintf(
        '%d sales from %s',
        $removed,
        (string) $found['filename']
    ));

    $pdo->commit();

    json_response([
        'success' => true,
        'message' => sprintf('Removed %d imported %s.', $removed, $removed === 1 ? 'sale' : 'sales'),
        'removed' => $removed,
    ]);
} catch (Throwable $exception) {
    if ($pdo->inTransaction()) {
        $pdo->rollBack();
    }
    throw $exception;
}

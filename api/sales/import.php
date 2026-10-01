<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/import_helpers.php';
require_once __DIR__ . '/../activity/helpers.php';

require_method('POST');
$user = require_auth('manager');

/**
 * Writes a file of past sales, or none of it.
 *
 * The file is validated again inside the transaction. The preview the person saw
 * could be minutes old, and a receipt number taken in between has to be caught here
 * rather than by a unique-key error halfway through the file.
 */
try {
    $file = sale_import_uploaded_file();
    $pdo = db();
    $pdo->beginTransaction();

    $result = sale_import_validate($pdo, sale_import_parse_csv($file['path']));
    if (!$result['valid']) {
        $pdo->rollBack();
        json_response([
            'success' => false,
            'message' => 'The CSV is no longer valid. Review the errors and preview it again.',
            'file_errors' => $result['file_errors'],
            'summary' => $result['summary'],
            'rows' => $result['rows'],
        ], 422);
    }

    $batchId = sale_import_write($pdo, $result['sales'], $file['name'], $user);

    log_activity($user, 'sales', 'CREATE', 'Imported past sales', sprintf(
        '%d sales (%d lines) from %s',
        $result['summary']['sales'],
        $result['summary']['rows'],
        $file['name']
    ));

    $pdo->commit();

    json_response([
        'success' => true,
        'message' => sprintf(
            'Imported %d %s from %s. Stock was not changed.',
            $result['summary']['sales'],
            $result['summary']['sales'] === 1 ? 'sale' : 'sales',
            $file['name']
        ),
        'batch_id' => $batchId,
        'summary' => $result['summary'],
    ]);
} catch (InvalidArgumentException $exception) {
    if (isset($pdo) && $pdo->inTransaction()) {
        $pdo->rollBack();
    }
    json_response(['success' => false, 'message' => $exception->getMessage()], 422);
} catch (Throwable $exception) {
    if (isset($pdo) && $pdo->inTransaction()) {
        $pdo->rollBack();
    }
    throw $exception;
}

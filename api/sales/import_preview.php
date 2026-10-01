<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/import_helpers.php';

require_method('POST');
require_auth('manager');

// Reads the whole file and writes nothing. The import that follows validates again
// against the database as it is at that moment, because a receipt number can be
// taken between the two calls.
try {
    $file = sale_import_uploaded_file();
    $result = sale_import_validate(db(), sale_import_parse_csv($file['path']));
    json_response([
        'success' => true,
        'valid' => $result['valid'],
        'filename' => $file['name'],
        'file_errors' => $result['file_errors'],
        'summary' => $result['summary'],
        'rows' => $result['rows'],
    ]);
} catch (InvalidArgumentException $exception) {
    json_response(['success' => false, 'message' => $exception->getMessage()], 422);
}

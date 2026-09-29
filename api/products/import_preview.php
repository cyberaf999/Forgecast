<?php

declare(strict_types=1);

require_once __DIR__ . '/../bootstrap.php';
require_once __DIR__ . '/import_helpers.php';

require_method('POST');
require_auth('manager');

try {
    $file = product_import_uploaded_file();
    $result = product_import_validate(db(), product_import_parse_csv($file['path']));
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

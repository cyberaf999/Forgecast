<?php

declare(strict_types=1);

/**
 * Lightweight structured logger.
 *
 * Writes newline-delimited JSON records to storage/logs/app-YYYY-MM-DD.log so
 * incidents can be searched and correlated without a third-party dependency.
 * Each file is size-rotated; the newest rotated copy keeps the ".1" suffix.
 * Logging never throws: a logging failure must not break the request that
 * triggered it, so every path degrades to PHP's error_log().
 */

const FORGECAST_LOG_MAX_BYTES = 5_242_880; // 5 MB
const FORGECAST_LOG_KEEP_FILES = 5;

function forgecast_log_dir(): string
{
    return dirname(__DIR__, 2) . '/storage/logs';
}

/**
 * Record an application event.
 *
 * @param string         $message   Short, stable description ("sale create failed").
 * @param Throwable|null  $throwable Optional exception whose class/message/location is captured.
 * @param array<string,mixed> $context Extra structured fields (ids, counts — never secrets).
 * @param string         $level     "error" (default), "warning", or "info".
 */
function forgecast_log(string $message, ?Throwable $throwable = null, array $context = [], string $level = 'error'): void
{
    $record = [
        'time' => date('c'),
        'level' => $level,
        'message' => $message,
        'request' => [
            'method' => $_SERVER['REQUEST_METHOD'] ?? (PHP_SAPI === 'cli' ? 'CLI' : ''),
            'path' => $_SERVER['SCRIPT_NAME'] ?? ($_SERVER['argv'][0] ?? ''),
            'ip' => $_SERVER['REMOTE_ADDR'] ?? '',
        ],
        'user_id' => isset($_SESSION['user']['id']) ? (int) $_SESSION['user']['id'] : null,
    ];

    if ($throwable !== null) {
        $record['exception'] = [
            'class' => $throwable::class,
            'message' => $throwable->getMessage(),
            'file' => $throwable->getFile(),
            'line' => $throwable->getLine(),
        ];
    }

    if ($context !== []) {
        $record['context'] = $context;
    }

    $line = json_encode($record, JSON_UNESCAPED_SLASHES | JSON_UNESCAPED_UNICODE | JSON_PARTIAL_OUTPUT_ON_ERROR);
    if ($line === false) {
        error_log('FORGECAST ' . $message . ($throwable ? ': ' . $throwable->getMessage() : ''));
        return;
    }

    // Mirror to the web server log so existing monitoring still sees failures.
    error_log('FORGECAST ' . $message . ($throwable ? ': ' . $throwable->getMessage() : ''));

    try {
        $directory = forgecast_log_dir();
        if (!is_dir($directory) && !@mkdir($directory, 0775, true) && !is_dir($directory)) {
            return;
        }

        $file = $directory . '/app-' . date('Y-m-d') . '.log';
        forgecast_log_rotate($file);
        @file_put_contents($file, $line . PHP_EOL, FILE_APPEND | LOCK_EX);
    } catch (Throwable $loggingFailure) {
        // Never recurse back into forgecast_log() here: this is the failure
        // path for the log file itself, so falling back to plain error_log
        // avoids an infinite loop if writing keeps failing.
        error_log('FORGECAST logger failure: ' . $loggingFailure->getMessage());
    }
}

function forgecast_log_rotate(string $file): void
{
    if (!is_file($file) || filesize($file) < FORGECAST_LOG_MAX_BYTES) {
        return;
    }

    $oldest = $file . '.' . FORGECAST_LOG_KEEP_FILES;
    if (is_file($oldest)) {
        @unlink($oldest);
    }

    for ($index = FORGECAST_LOG_KEEP_FILES - 1; $index >= 1; $index--) {
        $current = $file . '.' . $index;
        if (is_file($current)) {
            @rename($current, $file . '.' . ($index + 1));
        }
    }

    @rename($file, $file . '.1');
}

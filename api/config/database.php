<?php

declare(strict_types=1);

function config_value(string $name, string $default = ''): string
{
    $value = getenv($name);
    if ($value !== false) {
        return $value;
    }

    static $localEnvironment = null;
    if ($localEnvironment === null) {
        $localEnvironment = [];
        $environmentFile = dirname(__DIR__, 2) . '/.env';
        if (is_file($environmentFile) && is_readable($environmentFile)) {
            foreach (file($environmentFile, FILE_IGNORE_NEW_LINES | FILE_SKIP_EMPTY_LINES) ?: [] as $line) {
                $line = trim($line);
                if ($line === '' || str_starts_with($line, '#') || !str_contains($line, '=')) continue;
                [$key, $localValue] = array_map('trim', explode('=', $line, 2));
                $localEnvironment[$key] = trim($localValue, "\"'");
            }
        }
    }

    return $localEnvironment[$name] ?? $default;
}

function db(): PDO
{
    static $pdo = null;

    if ($pdo instanceof PDO) {
        return $pdo;
    }

    $dsn = sprintf(
        'mysql:host=%s;port=%s;dbname=%s;charset=utf8mb4',
        config_value('FORGECAST_DB_HOST', '127.0.0.1'),
        config_value('FORGECAST_DB_PORT', '3306'),
        config_value('FORGECAST_DB_NAME', 'napao_trading_db')
    );

    try {
        $pdo = new PDO($dsn, config_value('FORGECAST_DB_USER', 'root'), config_value('FORGECAST_DB_PASS'), [
            PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
            PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
        ]);
        $pdo->exec("SET time_zone = '+08:00'");
    } catch (PDOException $exception) {
        error_log('FORGECAST database connection error: ' . $exception->getMessage());
        if (function_exists('json_response')) {
            json_response(['success' => false, 'message' => 'Database connection failed.'], 500);
        }
        throw $exception;
    }

    return $pdo;
}

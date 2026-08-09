<?php

declare(strict_types=1);

date_default_timezone_set('Asia/Manila');

session_start();

require_once __DIR__ . '/config/database.php';

function json_response(array $payload, int $statusCode = 200): void
{
    http_response_code($statusCode);
    header('Content-Type: application/json; charset=utf-8');
    echo json_encode($payload);
    exit;
}

function request_data(): array
{
    $contentType = $_SERVER['CONTENT_TYPE'] ?? '';

    if (stripos($contentType, 'application/json') !== false) {
        $rawInput = file_get_contents('php://input');
        $decoded = json_decode($rawInput ?: '[]', true);

        return is_array($decoded) ? $decoded : [];
    }

    return $_POST;
}

function require_method(string $method): void
{
    if (($_SERVER['REQUEST_METHOD'] ?? 'GET') !== strtoupper($method)) {
        json_response([
            'success' => false,
            'message' => 'Method not allowed.',
        ], 405);
    }
}

function current_user(): ?array
{
    return $_SESSION['user'] ?? null;
}

function require_auth(?string $requiredRole = null): array
{
    $user = current_user();

    if (!$user) {
        json_response([
            'success' => false,
            'message' => 'Authentication required.',
        ], 401);
    }

    $role = $user['role'] ?? '';
    $hasRequiredRole = $requiredRole === null
        || ($requiredRole === 'admin' && in_array($role, ['admin', 'super_admin'], true))
        || ($requiredRole !== 'admin' && $role === $requiredRole);

    if (!$hasRequiredRole) {
        json_response([
            'success' => false,
            'message' => 'You do not have permission for this action.',
        ], 403);
    }

    return $user;
}

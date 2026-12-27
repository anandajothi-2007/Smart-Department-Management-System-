<?php
declare(strict_types=1);

function startSession(): void
{
    if (session_status() !== PHP_SESSION_ACTIVE) {
        session_set_cookie_params([
            'httponly' => true,
            'secure' => false,
            'samesite' => 'Lax',
        ]);
        session_start();
    }
}

function requireRole(array $roles): array
{
    startSession();
    if (!isset($_SESSION['user']) || !is_array($_SESSION['user'])) {
        jsonResponse(['success' => false, 'message' => 'Authentication required'], 401);
    }
    if (!in_array($_SESSION['user']['role'], $roles, true)) {
        jsonResponse(['success' => false, 'message' => 'Insufficient permissions'], 403);
    }
    return $_SESSION['user'];
}

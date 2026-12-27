<?php
declare(strict_types=1);

require_once __DIR__ . '/../utils/response.php';
require_once __DIR__ . '/../config/database.php';
corsHeaders();

$action = (string)($_GET['action'] ?? '');

if (session_status() !== PHP_SESSION_ACTIVE) {
    session_set_cookie_params([
        'httponly' => true,
        'secure' => false,
        'samesite' => 'Lax',
    ]);
    session_start();
}

if ($action === 'login') {
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        jsonResponse(['success' => false, 'message' => 'POST required'], 405);
    }
    $body = json_decode(file_get_contents('php://input'), true) ?: [];
    $identifier = trim((string)($body['identifier'] ?? ''));
    $password = (string)($body['password'] ?? '');
    if ($identifier === '' || $password === '') {
        jsonResponse(['success' => false, 'message' => 'Identifier and password are required'], 422);
    }
    try {
        $pdo = databaseConnection();
        $stmt = $pdo->prepare(
            'SELECT u.id,u.identifier,u.password_hash,u.display_name,u.requires_password_change,r.name AS role
             FROM users u JOIN roles r ON r.id=u.role_id
             WHERE u.identifier=? AND u.active=1'
        );
        $stmt->execute([$identifier]);
        $user = $stmt->fetch();
        if (!$user || !password_verify($password, $user['password_hash'])) {
            jsonResponse(['success' => false, 'message' => 'Invalid credentials'], 401);
        }
        $assignedRoles = [$user['role']];
        $roleTable = $pdo->query("SHOW TABLES LIKE 'user_roles'");
        if ($roleTable->rowCount() > 0) {
            $roleStmt = $pdo->prepare(
                'SELECT r.name FROM user_roles ur JOIN roles r ON r.id=ur.role_id
                 WHERE ur.user_id=? ORDER BY r.name'
            );
            $roleStmt->execute([$user['id']]);
            $assignedRoles = array_values(array_unique(array_merge(
                [$user['role']],
                array_column($roleStmt->fetchAll(), 'name')
            )));
        }
        $_SESSION['user'] = [
            'id' => (int)$user['id'],
            'identifier' => $user['identifier'],
            'display_name' => $user['display_name'],
            'role' => $user['role'],
        ];
        $_SESSION['assigned_roles'] = $assignedRoles;
        jsonResponse([
            'success' => true,
            'role' => $user['role'],
            'assigned_roles' => $assignedRoles,
            'requires_password_change' => (bool)$user['requires_password_change'],
            'user' => $_SESSION['user'],
        ]);
    } catch (Throwable $error) {
        jsonResponse(['success' => false, 'message' => 'Login failed', 'error' => $error->getMessage()], 500);
    }
}

if ($action === 'me') {
    if (!isset($_SESSION['user'])) {
        jsonResponse(['success' => false, 'message' => 'Authentication required'], 401);
    }
    jsonResponse([
        'success' => true,
        'user' => $_SESSION['user'],
        'assigned_roles' => $_SESSION['assigned_roles'] ?? [$_SESSION['user']['role']],
    ]);
}

if ($action === 'switch-role') {
    if (!isset($_SESSION['user'])) {
        jsonResponse(['success' => false, 'message' => 'Authentication required'], 401);
    }
    $body = json_decode(file_get_contents('php://input'), true) ?: [];
    $role = trim((string)($body['role'] ?? ''));
    $assignedRoles = $_SESSION['assigned_roles'] ?? [$_SESSION['user']['role']];
    if (!in_array($role, $assignedRoles, true)) {
        jsonResponse(['success' => false, 'message' => 'Unauthorized role'], 403);
    }
    $_SESSION['user']['role'] = $role;
    jsonResponse(['success' => true, 'role' => $role, 'user' => $_SESSION['user']]);
}

if ($action === 'change-password') {
    if (!isset($_SESSION['user'])) {
        jsonResponse(['success' => false, 'message' => 'Authentication required'], 401);
    }
    if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
        jsonResponse(['success' => false, 'message' => 'POST required'], 405);
    }
    $body = json_decode(file_get_contents('php://input'), true) ?: [];
    $password = (string)($body['password'] ?? '');
    if (strlen($password) < 8) {
        jsonResponse(['success' => false, 'message' => 'Password must be at least 8 characters'], 422);
    }
    try {
        $pdo = databaseConnection();
        $stmt = $pdo->prepare('UPDATE users SET password_hash=?,requires_password_change=0 WHERE id=?');
        $stmt->execute([password_hash($password, PASSWORD_DEFAULT), $_SESSION['user']['id']]);
        jsonResponse(['success' => true, 'message' => 'Password changed']);
    } catch (Throwable $error) {
        jsonResponse(['success' => false, 'message' => 'Password change failed'], 500);
    }
}

if ($action === 'reset-password') {
    jsonResponse([
        'success' => false,
        'message' => 'Password recovery is demo-only and restricted. Contact the administrator.',
    ], 403);
}

if ($action === 'logout') {
    $_SESSION = [];
    if (ini_get('session.use_cookies')) {
        $params = session_get_cookie_params();
        setcookie(session_name(), '', time() - 42000, $params['path'], $params['domain'], $params['secure'], $params['httponly']);
    }
    session_destroy();
    jsonResponse(['success' => true, 'message' => 'Logged out']);
}

jsonResponse(['success' => false, 'message' => 'Unknown action'], 404);

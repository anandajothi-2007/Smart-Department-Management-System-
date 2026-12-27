<?php
declare(strict_types=1);
require_once __DIR__ . '/../utils/response.php';
require_once __DIR__ . '/../config/database.php';
corsHeaders();
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    jsonResponse(['success' => false, 'message' => 'POST required'], 405);
}
$body = json_decode(file_get_contents('php://input'), true) ?: [];
$identifier = trim((string)($body['identifier'] ?? ''));
$password = (string)($body['password'] ?? '');
$expectedRole = trim((string)($body['role'] ?? ''));

if ($identifier === '' || $password === '' || $expectedRole === '') {
    jsonResponse(['success' => false, 'message' => 'Identifier, password and role are required'], 422);
}

try {
    $pdo = databaseConnection();
    $stmt = $pdo->prepare(
        'SELECT u.id,u.identifier,u.password_hash,u.display_name,r.name AS role
         FROM users u JOIN roles r ON r.id=u.role_id
         WHERE u.identifier=? AND r.name=? AND u.active=1'
    );
    $stmt->execute([$identifier, $expectedRole]);
    $user = $stmt->fetch();
    if (!$user || !password_verify($password, $user['password_hash'])) {
        jsonResponse(['success' => false, 'message' => 'Invalid credentials'], 401);
    }
    session_start();
    $_SESSION['user'] = [
        'id' => (int)$user['id'],
        'identifier' => $user['identifier'],
        'display_name' => $user['display_name'],
        'role' => $user['role'],
    ];
    jsonResponse([
        'success' => true,
        'user' => $_SESSION['user'],
        'role' => $user['role'],
    ]);
} catch (Throwable $error) {
    jsonResponse(['success' => false, 'message' => 'Login failed', 'error' => $error->getMessage()], 500);
}

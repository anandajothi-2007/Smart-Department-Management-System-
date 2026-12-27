<?php
declare(strict_types=1);
require_once __DIR__ . '/../utils/response.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../middleware/auth.php';
corsHeaders();

try {
    $pdo = databaseConnection();
    $method = $_SERVER['REQUEST_METHOD'];
    if ($method === 'GET') {
        $rows = $pdo->query(
            'SELECT id,title,description,academic_year,semester,category,publication_date,publication_time,publisher_name,publisher_role,pinned
             FROM announcements ORDER BY publication_date DESC, publication_time DESC'
        )->fetchAll();
        jsonResponse(['success' => true, 'data' => $rows]);
    }
    if ($method === 'POST') {
        requireRole(['Faculty','HOD','Admin']);
        $body = json_decode(file_get_contents('php://input'), true) ?: [];
        foreach (['title','category','publication_date','publication_time'] as $field) {
            if (trim((string)($body[$field] ?? '')) === '') {
                jsonResponse(['success' => false, 'message' => "{$field} is required"], 422);
            }
        }
        $stmt = $pdo->prepare(
            'INSERT INTO announcements (title,description,academic_year,semester,category,publication_date,publication_time,publisher_name,publisher_role,publisher_id,pinned)
             VALUES (?,?,?,?,?,?,?,?,?,?,?)'
        );
        $user = $_SESSION['user'];
        $stmt->execute([
            trim($body['title']), trim($body['description'] ?? ''), $body['academic_year'] ?? null,
            $body['semester'] ?? null, trim($body['category']), $body['publication_date'],
            $body['publication_time'], $user['display_name'] ?? $user['identifier'], $user['role'],
            $user['id'], !empty($body['pinned']) ? 1 : 0,
        ]);
        jsonResponse(['success' => true, 'id' => (int)$pdo->lastInsertId()], 201);
    }
    jsonResponse(['success' => false, 'message' => 'Method not supported'], 405);
} catch (Throwable $error) {
    jsonResponse(['success' => false, 'message' => 'Announcement operation failed', 'error' => $error->getMessage()], 500);
}

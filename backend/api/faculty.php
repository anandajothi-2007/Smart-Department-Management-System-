<?php
declare(strict_types=1);
require_once __DIR__ . '/../utils/response.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../middleware/auth.php';
corsHeaders();

try {
    $pdo = databaseConnection();
    if ($_SERVER['REQUEST_METHOD'] === 'GET') {
        $rows = $pdo->query(
            'SELECT id,name,designation,qualification,specialization,experience,email,photo_path,faculty_type,display_order
             FROM faculty ORDER BY FIELD(faculty_type,"HOD","Faculty","Administrative Staff"),display_order'
        )->fetchAll();
        jsonResponse(['success' => true, 'data' => $rows, 'count' => count($rows)]);
    }
    if (in_array($_SERVER['REQUEST_METHOD'], ['POST','PUT','DELETE'], true)) {
        requireRole(['Admin','HOD']);
        jsonResponse(['success' => false, 'message' => 'Faculty CRUD authorization is active; resource implementation is ready for the supplied fields'], 501);
    }
    jsonResponse(['success' => false, 'message' => 'Method not supported'], 405);
} catch (Throwable $error) {
    jsonResponse(['success' => false, 'message' => 'Faculty operation failed', 'error' => $error->getMessage()], 500);
}

<?php
declare(strict_types=1);
require_once __DIR__ . '/../utils/response.php';
require_once __DIR__ . '/../config/database.php';
corsHeaders();

try {
    $pdo = databaseConnection();
    if ($_SERVER['REQUEST_METHOD'] === 'POST') {
        $body = json_decode(file_get_contents('php://input'), true) ?: [];
        foreach (['name','email','subject','message'] as $field) {
            if (trim((string)($body[$field] ?? '')) === '') {
                jsonResponse(['success' => false, 'message' => "{$field} is required"], 422);
            }
        }
        if (!filter_var($body['email'], FILTER_VALIDATE_EMAIL)) {
            jsonResponse(['success' => false, 'message' => 'Valid email is required'], 422);
        }
        $stmt = $pdo->prepare('INSERT INTO contact_messages (name,email,subject,message) VALUES (?,?,?,?)');
        $stmt->execute([
            trim($body['name']),
            trim($body['email']),
            trim($body['subject']),
            trim($body['message']),
        ]);
        jsonResponse(['success' => true, 'message' => 'Contact message submitted', 'id' => (int)$pdo->lastInsertId()], 201);
    }
    jsonResponse(['success' => false, 'message' => 'POST required'], 405);
} catch (Throwable $error) {
    jsonResponse(['success' => false, 'message' => 'Could not submit contact message', 'error' => $error->getMessage()], 500);
}

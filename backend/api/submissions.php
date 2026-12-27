<?php
declare(strict_types=1);
require_once __DIR__ . '/../utils/response.php';
require_once __DIR__ . '/../config/database.php';
require_once __DIR__ . '/../middleware/auth.php';
corsHeaders();

try {
    $pdo = databaseConnection();
    $method = $_SERVER['REQUEST_METHOD'];
    if ($method === 'POST') {
        $user = requireRole(['Student']);
        $body = json_decode(file_get_contents('php://input'), true) ?: [];
        foreach (['title','description','event_date','club_id'] as $field) {
            if (trim((string)($body[$field] ?? '')) === '') {
                jsonResponse(['success' => false, 'message' => "{$field} is required"], 422);
            }
        }
        $stmt = $pdo->prepare(
            'INSERT INTO student_submissions (student_id,club_id,title,description,event_date,status)
             VALUES (?,?,?,?,?,"Pending")'
        );
        $stmt->execute([$user['id'],$body['club_id'],$body['title'],$body['description'],$body['event_date']]);
        $submissionId = (int)$pdo->lastInsertId();
        if (!empty($body['participants']) && is_array($body['participants'])) {
            $participant = $pdo->prepare('INSERT INTO participants (submission_id,name,register_number,details) VALUES (?,?,?,?)');
            foreach ($body['participants'] as $row) {
                $participant->execute([$submissionId,$row['name'] ?? null,$row['register_number'] ?? null,$row['details'] ?? null]);
            }
        }
        if (!empty($body['judges']) && is_array($body['judges'])) {
            $judge = $pdo->prepare('INSERT INTO judges (submission_id,name,designation,details) VALUES (?,?,?,?)');
            foreach ($body['judges'] as $row) {
                $judge->execute([$submissionId,$row['name'] ?? null,$row['designation'] ?? null,$row['details'] ?? null]);
            }
        }
        jsonResponse(['success' => true, 'id' => $submissionId], 201);
    }
    if ($method === 'GET') {
        $user = requireRole(['Student','Faculty','HOD','Admin']);
        if (in_array($user['role'], ['Faculty','HOD','Admin'], true)) {
            $rows = $pdo->query('SELECT * FROM student_submissions ORDER BY created_at DESC')->fetchAll();
        } else {
            $stmt = $pdo->prepare('SELECT * FROM student_submissions WHERE student_id=? ORDER BY created_at DESC');
            $stmt->execute([$user['id']]);
            $rows = $stmt->fetchAll();
        }
        jsonResponse(['success' => true, 'data' => $rows]);
    }
    if ($method === 'PUT') {
        $user = requireRole(['Student','Faculty','HOD','Admin']);
        $body = json_decode(file_get_contents('php://input'), true) ?: [];
        $id = (int)($body['id'] ?? 0);
        if (!$id) jsonResponse(['success'=>false,'message'=>'Submission id required'],422);
        if (isset($body['decision']) && in_array($user['role'], ['Faculty','HOD','Admin'], true)) {
            if (!in_array($body['decision'], ['Approved','Rejected'], true)) jsonResponse(['success'=>false,'message'=>'Invalid decision'],422);
            $pdo->beginTransaction();
            $update = $pdo->prepare('UPDATE student_submissions SET status=? WHERE id=?');
            $update->execute([$body['decision'], $id]);
            $approval = $pdo->prepare('INSERT INTO submission_approvals (submission_id,reviewer_id,decision,remarks) VALUES (?,?,?,?)');
            $approval->execute([$id,$user['id'],$body['decision'],$body['remarks'] ?? null]);
            $pdo->commit();
            jsonResponse(['success'=>true,'decision'=>$body['decision']]);
        }
        $userCheck = $pdo->prepare('SELECT student_id FROM student_submissions WHERE id=?');
        $userCheck->execute([$id]);
        $studentId = (int)$userCheck->fetchColumn();
        if ($user['role'] !== 'Student' || $studentId !== $user['id']) {
            jsonResponse(['success'=>false,'message'=>'Cannot edit another student submission'],403);
        }
        $update = $pdo->prepare('UPDATE student_submissions SET title=?,description=?,event_date=?,updated_at=CURRENT_TIMESTAMP WHERE id=?');
        $update->execute([$body['title'] ?? '',$body['description'] ?? '',$body['event_date'] ?? null,$id]);
        jsonResponse(['success'=>true,'message'=>'Submission updated']);
    }
    jsonResponse(['success'=>false,'message'=>'Method not supported'],405);
} catch (Throwable $error) {
    jsonResponse(['success'=>false,'message'=>'Submission operation failed','error'=>$error->getMessage()],500);
}

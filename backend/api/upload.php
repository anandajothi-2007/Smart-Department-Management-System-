<?php
declare(strict_types=1);
require_once __DIR__ . '/../utils/response.php';
require_once __DIR__ . '/../middleware/auth.php';
corsHeaders();
$user = requireRole(['Student','Faculty','HOD','Admin']);

if ($_SERVER['REQUEST_METHOD'] !== 'POST' || empty($_FILES['file'])) {
    jsonResponse(['success'=>false,'message'=>'File upload required'],422);
}
$file = $_FILES['file'];
$allowed = [
    'application/pdf'=>'pdf','application/msword'=>'doc',
    'application/vnd.openxmlformats-officedocument.wordprocessingml.document'=>'docx',
    'image/jpeg'=>'jpg','image/png'=>'png',
];
if ($file['error'] !== UPLOAD_ERR_OK) jsonResponse(['success'=>false,'message'=>'Upload failed'],400);
if ($file['size'] > 10*1024*1024) jsonResponse(['success'=>false,'message'=>'Maximum file size is 10 MB'],413);
$mime = mime_content_type($file['tmp_name']);
if (!isset($allowed[$mime])) jsonResponse(['success'=>false,'message'=>'Unsupported file type'],415);
$folder = __DIR__ . '/../uploads/';
if (!is_dir($folder)) mkdir($folder,0755,true);
$filename = bin2hex(random_bytes(16)).'.'.$allowed[$mime];
if (!move_uploaded_file($file['tmp_name'],$folder.$filename)) jsonResponse(['success'=>false,'message'=>'Could not store file'],500);
jsonResponse(['success'=>true,'filename'=>$filename,'path'=>'uploads/'.$filename,'type'=>$allowed[$mime]],201);

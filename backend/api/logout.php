<?php
declare(strict_types=1);
require_once __DIR__ . '/../utils/response.php';
corsHeaders();
session_start();
$_SESSION = [];
session_destroy();
jsonResponse(['success' => true, 'message' => 'Logged out']);

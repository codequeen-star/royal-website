<?php
require_once __DIR__ . '/../db.php';
require_once __DIR__ . '/../helpers.php';

requireMethod('POST');

$data = readJsonInput();
$name = trim($data['name'] ?? '');
$phone = trim($data['phone'] ?? '');
$problem = trim($data['problem'] ?? '');

if (!$name || !$phone || !$problem) {
    jsonResponse(['success' => false, 'message' => 'Please fill all fields'], 400);
}
if (!validateName($name)) {
    jsonResponse(['success' => false, 'message' => 'Name should contain only letters'], 400);
}
if (!validatePhone($phone)) {
    jsonResponse(['success' => false, 'message' => 'Phone number must be 11 digits'], 400);
}
if (strlen($problem) < 10) {
    jsonResponse(['success' => false, 'message' => 'Problem must be at least 10 characters'], 400);
}

$userId = !empty($_SESSION['user_id']) ? (int) $_SESSION['user_id'] : null;

$db = getDb();
$stmt = $db->prepare('INSERT INTO medical_requests (user_id, name, phone, problem) VALUES (?, ?, ?, ?)');
$stmt->execute([$userId, $name, $phone, $problem]);

jsonResponse(['success' => true, 'message' => 'Medical request sent successfully']);

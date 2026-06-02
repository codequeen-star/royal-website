<?php
require_once __DIR__ . '/../db.php';
require_once __DIR__ . '/../helpers.php';

requireMethod('POST');

$data = readJsonInput();
$name = trim($data['name'] ?? '');
$email = trim($data['email'] ?? '');
$message = trim($data['message'] ?? '');

if (!$name || !$email || !$message) {
    jsonResponse(['success' => false, 'message' => 'Please fill all fields'], 400);
}
if (!validateEmail($email)) {
    jsonResponse(['success' => false, 'message' => 'Please enter a valid email'], 400);
}

$db = getDb();
$stmt = $db->prepare('INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)');
$stmt->execute([$name, $email, $message]);

jsonResponse(['success' => true, 'message' => 'Message sent successfully!']);

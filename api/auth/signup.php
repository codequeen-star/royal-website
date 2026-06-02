<?php
require_once __DIR__ . '/../db.php';
require_once __DIR__ . '/../helpers.php';

requireMethod('POST');

$data = readJsonInput();
$name = trim($data['name'] ?? '');
$email = trim($data['email'] ?? '');
$phone = trim($data['phone'] ?? '');
$password = $data['password'] ?? '';
$confirm = $data['confirm'] ?? '';

if (!$name || !$email || !$phone || !$password || !$confirm) {
    jsonResponse(['success' => false, 'message' => 'Please fill all fields'], 400);
}
if (!validateName($name)) {
    jsonResponse(['success' => false, 'message' => 'Name should contain only letters'], 400);
}
if (!validatePhone($phone)) {
    jsonResponse(['success' => false, 'message' => 'Phone number must be 11 digits'], 400);
}
if (!validateEmail($email)) {
    jsonResponse(['success' => false, 'message' => 'Invalid email format'], 400);
}
if (!validatePassword($password)) {
    jsonResponse(['success' => false, 'message' => 'Password must contain uppercase, lowercase, number & symbol'], 400);
}
if ($password !== $confirm) {
    jsonResponse(['success' => false, 'message' => 'Passwords do not match'], 400);
}

$db = getDb();
$stmt = $db->prepare('SELECT id FROM users WHERE email = ? LIMIT 1');
$stmt->execute([$email]);
if ($stmt->fetch()) {
    jsonResponse(['success' => false, 'message' => 'Email already registered'], 409);
}

$hash = password_hash($password, PASSWORD_DEFAULT);
$insert = $db->prepare('INSERT INTO users (name, email, phone, password_hash) VALUES (?, ?, ?, ?)');
$insert->execute([$name, $email, $phone, $hash]);

jsonResponse([
    'success' => true,
    'message' => 'Signup successful! Please login.',
]);

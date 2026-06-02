<?php
require_once __DIR__ . '/../db.php';
require_once __DIR__ . '/../helpers.php';

requireMethod('POST');

$data = readJsonInput();
$email = trim($data['email'] ?? '');
$password = $data['password'] ?? '';

if (!$email || !$password) {
    jsonResponse(['success' => false, 'message' => 'Please fill all fields'], 400);
}
if (!validateEmail($email)) {
    jsonResponse(['success' => false, 'message' => 'Enter valid email'], 400);
}

$db = getDb();
$stmt = $db->prepare('SELECT id, name, email, phone, password_hash FROM users WHERE email = ? LIMIT 1');
$stmt->execute([$email]);
$user = $stmt->fetch();

if (!$user || !password_verify($password, $user['password_hash'])) {
    jsonResponse(['success' => false, 'message' => 'Invalid email or password'], 401);
}

$_SESSION['user_id'] = (int) $user['id'];
$_SESSION['user_name'] = $user['name'];
$_SESSION['user_email'] = $user['email'];

jsonResponse([
    'success' => true,
    'message' => 'Login successful!',
    'user' => [
        'id' => (int) $user['id'],
        'name' => $user['name'],
        'email' => $user['email'],
        'phone' => $user['phone'],
    ],
]);

<?php
require_once __DIR__ . '/../db.php';
require_once __DIR__ . '/../helpers.php';

requireMethod('GET');

if (empty($_SESSION['user_id'])) {
    jsonResponse(['success' => true, 'loggedIn' => false]);
}

$db = getDb();
$stmt = $db->prepare('SELECT id, name, email, phone FROM users WHERE id = ? LIMIT 1');
$stmt->execute([(int) $_SESSION['user_id']]);
$user = $stmt->fetch();

if (!$user) {
    $_SESSION = [];
    jsonResponse(['success' => true, 'loggedIn' => false]);
}

jsonResponse([
    'success' => true,
    'loggedIn' => true,
    'user' => [
        'id' => (int) $user['id'],
        'name' => $user['name'],
        'email' => $user['email'],
        'phone' => $user['phone'],
    ],
]);

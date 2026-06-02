<?php
require_once __DIR__ . '/../db.php';
require_once __DIR__ . '/../helpers.php';

requireMethod('GET');

$userId = requireLogin();
$db = getDb();

$stmt = $db->prepare(
    'SELECT id, room_title, room_price, room_image, location_slug,
            guest_name, guest_email, guest_phone, check_in, check_out,
            guests, rooms_count, status, created_at
     FROM bookings
     WHERE user_id = ?
     ORDER BY created_at DESC'
);
$stmt->execute([$userId]);
$bookings = $stmt->fetchAll();

jsonResponse([
    'success' => true,
    'bookings' => $bookings,
]);

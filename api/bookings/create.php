<?php
require_once __DIR__ . '/../db.php';
require_once __DIR__ . '/../helpers.php';

requireMethod('POST');

$userId = requireLogin();
$data = readJsonInput();

$name = trim($data['name'] ?? '');
$email = trim($data['email'] ?? '');
$phone = trim($data['phone'] ?? '');
$checkIn = $data['checkin'] ?? $data['check_in'] ?? '';
$checkOut = $data['checkout'] ?? $data['check_out'] ?? '';
$roomTitle = trim($data['room_title'] ?? 'General Booking');
$roomPrice = trim($data['room_price'] ?? 'N/A');
$roomImage = trim($data['room_image'] ?? '');
$locationSlug = trim($data['location'] ?? '');
$roomId = !empty($data['room_id']) ? (int) $data['room_id'] : null;
$guests = max(1, (int) ($data['guests'] ?? 1));
$roomsCount = max(1, (int) ($data['rooms_count'] ?? 1));

if (!$name || !$email || !$phone || !$checkIn || !$checkOut) {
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
if ($checkIn >= $checkOut) {
    jsonResponse(['success' => false, 'message' => 'Check-out must be after check-in'], 400);
}

$db = getDb();
$sql = 'INSERT INTO bookings (
    user_id, room_id, room_title, room_price, room_image, location_slug,
    guest_name, guest_email, guest_phone, check_in, check_out, guests, rooms_count, status
) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)';

$stmt = $db->prepare($sql);
$stmt->execute([
    $userId,
    $roomId,
    $roomTitle,
    $roomPrice,
    $roomImage ?: null,
    $locationSlug ?: null,
    $name,
    $email,
    $phone,
    $checkIn,
    $checkOut,
    $guests,
    $roomsCount,
    'confirmed',
]);

jsonResponse([
    'success' => true,
    'message' => 'Booking confirmed successfully!',
    'booking_id' => (int) $db->lastInsertId(),
]);

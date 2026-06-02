<?php
if (session_status() === PHP_SESSION_NONE) {
    session_start();
}

function jsonResponse(array $data, int $code = 200): void
{
    http_response_code($code);
    header('Content-Type: application/json; charset=utf-8');
    header('Access-Control-Allow-Origin: *');
    header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
    header('Access-Control-Allow-Headers: Content-Type');
    echo json_encode($data);
    exit;
}

function readJsonInput(): array
{
    $raw = file_get_contents('php://input');
    if ($raw) {
        $decoded = json_decode($raw, true);
        if (is_array($decoded)) {
            return $decoded;
        }
    }
    return $_POST;
}

function requireMethod(string $method): void
{
    if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
        jsonResponse(['success' => true]);
    }
    if ($_SERVER['REQUEST_METHOD'] !== $method) {
        jsonResponse(['success' => false, 'message' => 'Method not allowed'], 405);
    }
}

function requireLogin(): int
{
    if (empty($_SESSION['user_id'])) {
        jsonResponse(['success' => false, 'message' => 'Please login first'], 401);
    }
    return (int) $_SESSION['user_id'];
}

function validateEmail(string $email): bool
{
    return (bool) filter_var($email, FILTER_VALIDATE_EMAIL);
}

function validatePhone(string $phone): bool
{
    return (bool) preg_match('/^[0-9]{11}$/', $phone);
}

function validateName(string $name): bool
{
    return (bool) preg_match('/^[A-Za-z\s]+$/', $name);
}

function validatePassword(string $password): bool
{
    return (bool) preg_match('/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/', $password);
}

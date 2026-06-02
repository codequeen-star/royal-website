<?php
/**
 * One-time database setup. Open: http://localhost:8080/api/install.php
 */
require_once __DIR__ . '/db.php';

header('Content-Type: text/html; charset=utf-8');

try {
    $db = getDb();

    $db->exec("
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL UNIQUE,
      phone TEXT NOT NULL,
      password_hash TEXT NOT NULL,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS hostels (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      location_slug TEXT NOT NULL,
      address TEXT NOT NULL,
      price_from REAL NOT NULL DEFAULT 0,
      image TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS rooms (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      hostel_id INTEGER NOT NULL,
      title TEXT NOT NULL,
      description TEXT,
      price REAL NOT NULL,
      image TEXT,
      location_slug TEXT NOT NULL,
      facilities TEXT,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (hostel_id) REFERENCES hostels(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS bookings (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      room_id INTEGER,
      room_title TEXT NOT NULL,
      room_price TEXT NOT NULL,
      room_image TEXT,
      location_slug TEXT,
      guest_name TEXT NOT NULL,
      guest_email TEXT NOT NULL,
      guest_phone TEXT NOT NULL,
      check_in TEXT NOT NULL,
      check_out TEXT NOT NULL,
      guests INTEGER DEFAULT 1,
      rooms_count INTEGER DEFAULT 1,
      status TEXT DEFAULT 'confirmed',
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS contact_messages (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      message TEXT NOT NULL,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP
    );

    CREATE TABLE IF NOT EXISTS medical_requests (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      problem TEXT NOT NULL,
      created_at TEXT DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
    );
    ");

    $count = (int) $db->query('SELECT COUNT(*) FROM hostels')->fetchColumn();
    if ($count === 0) {
        $hostels = [
            ['Royal Girls Hostel', 'near-gc-university', 'Faisalabad, Near GC University', 12000, 'image/card 1.jpg'],
            ['Comfort Stay Hostel', 'd-ground', 'Faisalabad, D Ground', 10000, 'image/card2.jpg'],
            ['Safe Haven Hostel', 'madina-town', 'Faisalabad, Madina Town', 9500, 'image/card3.jpg'],
        ];
        $ins = $db->prepare('INSERT INTO hostels (name, location_slug, address, price_from, image) VALUES (?,?,?,?,?)');
        foreach ($hostels as $h) {
            $ins->execute($h);
        }
        $rooms = [
            [1, 'Royal Girls Hostel - Deluxe Room', 'Comfortable deluxe room.', 12000, 'image/card 1.jpg', 'near-gc-university'],
            [2, 'Comfort Stay - Standard Room', 'Well-furnished standard room.', 10000, 'image/card2.jpg', 'd-ground'],
        ];
        $rins = $db->prepare('INSERT INTO rooms (hostel_id, title, description, price, image, location_slug) VALUES (?,?,?,?,?,?)');
        foreach ($rooms as $r) {
            $rins->execute($r);
        }
    }

    echo '<h2 style="color:green;font-family:sans-serif">Database ready!</h2>';
    echo '<p><a href="../index.html">Open Girls Hostel App</a></p>';
} catch (Throwable $e) {
    http_response_code(500);
    echo '<h2 style="color:red">Setup failed</h2><pre>' . htmlspecialchars($e->getMessage()) . '</pre>';
}

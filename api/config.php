<?php
/**
 * Database: SQLite (no XAMPP/MySQL needed). Set USE_SQLITE false + MySQL creds for phpMyAdmin.
 */
define('USE_SQLITE', true);
define('DB_PATH', dirname(__DIR__) . '/database/girls_hostel.db');

define('DB_HOST', 'localhost');
define('DB_USER', 'root');
define('DB_PASS', '');
define('DB_NAME', 'girls_hostel_db');

define('APP_NAME', 'Girls Hostel Booking');

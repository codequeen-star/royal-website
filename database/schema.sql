-- Girls Hostel Booking System
-- Import in phpMyAdmin or: mysql -u root < database/schema.sql

CREATE DATABASE IF NOT EXISTS girls_hostel_db
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE girls_hostel_db;

-- Users
CREATE TABLE IF NOT EXISTS users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  phone VARCHAR(20) NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Hostels
CREATE TABLE IF NOT EXISTS hostels (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  location_slug VARCHAR(80) NOT NULL,
  address VARCHAR(255) NOT NULL,
  price_from DECIMAL(10,2) NOT NULL DEFAULT 0,
  image VARCHAR(255) DEFAULT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  INDEX idx_location (location_slug)
) ENGINE=InnoDB;

-- Rooms
CREATE TABLE IF NOT EXISTS rooms (
  id INT AUTO_INCREMENT PRIMARY KEY,
  hostel_id INT NOT NULL,
  title VARCHAR(200) NOT NULL,
  description TEXT,
  price DECIMAL(10,2) NOT NULL,
  image VARCHAR(255) DEFAULT NULL,
  location_slug VARCHAR(80) NOT NULL,
  facilities TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (hostel_id) REFERENCES hostels(id) ON DELETE CASCADE,
  INDEX idx_room_location (location_slug)
) ENGINE=InnoDB;

-- Bookings
CREATE TABLE IF NOT EXISTS bookings (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  room_id INT NULL,
  room_title VARCHAR(200) NOT NULL,
  room_price VARCHAR(50) NOT NULL,
  room_image VARCHAR(255) DEFAULT NULL,
  location_slug VARCHAR(80) DEFAULT NULL,
  guest_name VARCHAR(100) NOT NULL,
  guest_email VARCHAR(150) NOT NULL,
  guest_phone VARCHAR(20) NOT NULL,
  check_in DATE NOT NULL,
  check_out DATE NOT NULL,
  guests INT DEFAULT 1,
  rooms_count INT DEFAULT 1,
  status ENUM('pending','confirmed','cancelled') DEFAULT 'confirmed',
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE,
  FOREIGN KEY (room_id) REFERENCES rooms(id) ON DELETE SET NULL,
  INDEX idx_user (user_id),
  INDEX idx_dates (check_in, check_out)
) ENGINE=InnoDB;

-- Contact messages
CREATE TABLE IF NOT EXISTS contact_messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(150) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB;

-- Medical help requests
CREATE TABLE IF NOT EXISTS medical_requests (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NULL,
  name VARCHAR(100) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  problem TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- Seed hostels
INSERT INTO hostels (name, location_slug, address, price_from, image) VALUES
('Royal Girls Hostel', 'near-gc-university', 'Faisalabad, Near GC University', 12000, 'image/card 1.jpg'),
('Comfort Stay Hostel', 'd-ground', 'Faisalabad, D Ground', 10000, 'image/card2.jpg'),
('Safe Haven Hostel', 'madina-town', 'Faisalabad, Madina Town', 9500, 'image/card3.jpg'),
('Elite Girls Residence', 'jinnah-colony', 'Faisalabad, Jinnah Colony', 11000, 'image/card4.jpg'),
('Student Comfort Hostel', 'peoples-colony', 'Faisalabad, Peoples Colony', 9000, 'image/card5.jpg'),
('Green Valley Hostel', 'satiana-road', 'Faisalabad, Satiana Road', 8500, 'image/card6.jpg'),
('Pearl Girls Hostel', 'kohinoor-city', 'Faisalabad, Kohinoor City', 13000, 'image/card7.avif'),
('Sunshine Hostel', 'susan-road', 'Faisalabad, Susan Road', 10500, 'image/card8.jpg'),
('City Center Hostel', 'gulberg', 'Faisalabad, Gulberg', 11500, 'image/card9.jpg'),
('Harmony Girls Hostel', 'sargodha-road', 'Faisalabad, Sargodha Road', 9800, 'image/card10.jpg');

-- Seed sample rooms (linked to hostels)
INSERT INTO rooms (hostel_id, title, description, price, image, location_slug) VALUES
(1, 'Royal Girls Hostel - Deluxe Room', 'Comfortable deluxe room with study desk and wardrobe.', 12000, 'image/card 1.jpg', 'near-gc-university'),
(1, 'Royal Girls Hostel - Shared Room', 'Affordable shared accommodation for students.', 8000, 'image/rep2.avif', 'near-gc-university'),
(2, 'Comfort Stay Hostel - Standard Room', 'Well-furnished standard room with WiFi.', 10000, 'image/card2.jpg', 'd-ground'),
(3, 'Safe Haven Hostel - Premium Room', 'Premium room with AC and security.', 13000, 'image/card3.jpg', 'madina-town'),
(4, 'Elite Girls Residence - Single Room', 'Private single room for focused study.', 11000, 'image/card4.jpg', 'jinnah-colony'),
(5, 'Student Comfort Hostel - Economy Room', 'Budget-friendly room with essentials.', 9000, 'image/card5.jpg', 'peoples-colony'),
(6, 'Green Valley Hostel - Twin Room', 'Twin sharing with attached facilities.', 8500, 'image/card6.jpg', 'satiana-road'),
(7, 'Pearl Girls Hostel - Luxury Suite', 'Luxury suite with premium amenities.', 16000, 'image/card7.avif', 'kohinoor-city'),
(8, 'Sunshine Hostel - Standard Room', 'Bright room with natural light.', 10500, 'image/card8.jpg', 'susan-road'),
(9, 'City Center Hostel - Deluxe Room', 'Central location deluxe room.', 11500, 'image/card9.jpg', 'gulberg');

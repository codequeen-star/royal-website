# Girls Hostel Booking System

## Quick start (Windows)

1. **Double-click `START.bat`** in this folder.
2. Browser opens: **http://localhost:8080**
3. Stop server: press `Ctrl+C` in the black window.

## First time setup (already done if you used Cursor)

- PHP 8.3: `winget install PHP.PHP.8.3`
- Database: SQLite file `database/girls_hostel.db` (no XAMPP/MySQL required)

## Test the app

1. **Signup** → http://localhost:8080/signup.html  
   - Password example: `Test@1234` (upper, lower, number, symbol)
2. **Login** → http://localhost:8080/login.html
3. **Home** → Search by location + dates → **Rooms** page filters
4. **Book Now** on a room → fill form → **My Bookings**

## MySQL (optional)

Edit `api/config.php`: set `USE_SQLITE` to `false` and import `database/schema.sql` in phpMyAdmin.

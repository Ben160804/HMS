-- Gemini-Generated Sample Data for Hotel Management System
-- Version 1.0
-- This script populates the tables with sample data for demonstration purposes.
-- It should be run AFTER the schema in 'db_schema.sql' has been created.

-- 1. Create Users
-- Using hardcoded UUIDs for predictability in sample data.
-- Passwords here are just placeholders. In a real app, they would be proper bcrypt hashes.
INSERT INTO users (id, full_name, email, password_hash, role) VALUES
('a1b2c3d4-e5f6-7890-1234-567890abcdef', 'Alice Admin', 'admin@hotel.com', '$2b$12$...', 'admin'),
('b2c3d4e5-f6a7-8901-2345-67890abcdef1', 'Bob Staff', 'staff@hotel.com', '$2b$12$...', 'staff'),
('c3d4e5f6-a7b8-9012-3456-7890abcdef12', 'Charlie Guest', 'charlie@guest.com', '$2b$12$...', 'guest'),
('d4e5f6a7-b8c9-0123-4567-890abcdef123', 'Diana Guest', 'diana@guest.com', '$2b$12$...', 'guest');

-- 2. Create Room Types
INSERT INTO room_types (id, name, description, capacity) VALUES
(1, 'Standard Queen', 'A comfortable room with one queen-sized bed.', 2),
(2, 'Deluxe King', 'A spacious room with a king-sized bed and a city view.', 2),
(3, 'Family Suite', 'A two-room suite with a king bed and two single beds, perfect for families.', 4);

-- 3. Create Rooms
INSERT INTO rooms (room_number, room_type_id, price_per_night, status) VALUES
('101', 1, 150.00, 'available'),
('102', 1, 155.00, 'available'),
('201', 2, 250.00, 'available'),
('202', 2, 260.00, 'under_maintenance'),
('301', 3, 450.00, 'available');

-- 4. Create Bookings
-- Booking 1: A past booking for Charlie
INSERT INTO bookings (id, guest_id, room_id, check_in_date, check_out_date, total_amount, status) VALUES
('e5f6a7b8-c9d0-1234-5678-90abcdef1234', 'c3d4e5f6-a7b8-9012-3456-7890abcdef12', 1, '2025-10-01', '2025-10-05', 600.00, 'checked_out');

-- Booking 2: An upcoming confirmed booking for Diana
INSERT INTO bookings (id, guest_id, room_id, check_in_date, check_out_date, total_amount, status) VALUES
('f6a7b8c9-d0e1-2345-6789-0abcdef12345', 'd4e5f6a7-b8c9-0123-4567-890abcdef123', 3, '2026-02-10', '2026-02-15', 2250.00, 'confirmed');

-- Booking 3: A booking currently checked in
INSERT INTO bookings (id, guest_id, room_id, check_in_date, check_out_date, total_amount, status) VALUES
('a7b8c9d0-e1f2-3456-7890-bcdef1234567', 'c3d4e5f6-a7b8-9012-3456-7890abcdef12', 2, '2025-12-15', '2025-12-20', 620.00, 'checked_in');

-- Booking 4: A cancelled booking
INSERT INTO bookings (id, guest_id, room_id, check_in_date, check_out_date, total_amount, status) VALUES
('b8c9d0e1-f2a3-4567-8901-cdef12345678', 'd4e5f6a7-b8c9-0123-4567-890abcdef123', 1, '2026-01-20', '2026-01-22', 300.00, 'cancelled');

-- This insert will FAIL due to the double-booking EXCLUDE constraint, demonstrating its effectiveness.
-- It overlaps with Booking 2 (Diana's booking in room 301).
-- UNCOMMENT TO TEST THE CONSTRAINT:
/*
INSERT INTO bookings (guest_id, room_id, check_in_date, check_out_date, total_amount, status) VALUES
('c3d4e5f6-a7b8-9012-3456-7890abcdef12', 3, '2026-02-14', '2026-02-18', 1800.00, 'confirmed');
*/

-- 5. Create Services
INSERT INTO services (id, name, description, price) VALUES
(1, 'Room Service: Breakfast', 'Continental breakfast delivered to your room.', 25.00),
(2, 'Laundry Service', 'Per bag of laundry, washed and folded.', 40.00),
(3, 'Airport Transfer', 'One-way transfer to or from the airport.', 75.00);

-- 6. Add Services to a Booking
-- Add breakfast and laundry to Diana's upcoming booking
INSERT INTO booking_services (booking_id, service_id, quantity, price_at_time_of_order) VALUES
('f6a7b8c9-d0e1-2345-6789-0abcdef12345', 1, 2, 25.00), -- 2 breakfasts
('f6a7b8c9-d0e1-2345-6789-0abcdef12345', 2, 1, 40.00); -- 1 bag of laundry

-- 7. Add Payments
-- A successful full payment for Charlie's past booking
INSERT INTO payments (booking_id, amount, payment_method, status, transaction_id) VALUES
('e5f6a7b8-c9d0-1234-5678-90abcdef1234', 600.00, 'Credit Card', 'successful', 'ch_12345ABC');

-- A deposit payment for Diana's upcoming booking
INSERT INTO payments (booking_id, amount, payment_method, status, transaction_id) VALUES
('f6a7b8c9-d0e1-2345-6789-0abcdef12345', 500.00, 'Credit Card', 'successful', 'ch_67890DEF');

-- 8. Create an Audit Log Entry
-- Log the action of an admin confirming Diana's booking.
-- In a real application, this would be created by a trigger or application logic.
INSERT INTO audit_logs (user_id, action, table_name, record_id, old_values, new_values, description) VALUES
('a1b2c3d4-e5f6-7890-1234-567890abcdef', 'UPDATE_STATUS', 'bookings', 'f6a7b8c9-d0e1-2345-6789-0abcdef12345',
'{"status": "pending"}', '{"status": "confirmed"}', 'Admin Alice confirmed booking for guest Diana Guest.');

-- End of Sample Data

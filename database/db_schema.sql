-- Gemini-Generated PostgreSQL Schema for Hotel Management System
-- Version 1.0
-- Design Goals:
-- 1. Normalized to 3NF where practical.
-- 2. Production-grade data types and constraints.
-- 3. Role-based access control via a 'users' table.
-- 4. Derivable room availability (no 'is_available' boolean).
-- 5. Robust prevention of double-bookings and invalid date ranges.
-- 6. Audit trail for administrative actions.

-- Enable necessary extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "btree_gist";

-- Drop existing objects in reverse order of dependency to allow for clean re-runs
DROP TABLE IF EXISTS audit_logs;
DROP TABLE IF EXISTS payments;
DROP TABLE IF EXISTS booking_services;
DROP TABLE IF EXISTS services;
DROP TABLE IF EXISTS bookings;
DROP TABLE IF EXISTS rooms;
DROP TABLE IF EXISTS room_types;
DROP TABLE IF EXISTS users;
DROP TYPE IF EXISTS user_role;
DROP TYPE IF EXISTS booking_status;
DROP TYPE IF EXISTS payment_status;

-- TYPE DEFINITIONS
-- Using ENUM types for roles and statuses provides type safety and is more efficient than VARCHAR.

CREATE TYPE user_role AS ENUM ('guest', 'staff', 'admin');
CREATE TYPE booking_status AS ENUM ('pending', 'confirmed', 'checked_in', 'checked_out', 'cancelled');
CREATE TYPE payment_status AS ENUM ('pending', 'successful', 'failed');

-- TABLE CREATION

-- Users Table: Stores all individuals interacting with the system, distinguished by role.
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    full_name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL UNIQUE,
    password_hash VARCHAR(255) NOT NULL, -- Store hashed passwords, e.g., using bcrypt
    role user_role NOT NULL DEFAULT 'guest',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT email_format CHECK (email ~* '^[A-Za-z0-9._+%-]+@[A-Za-z0-9.-]+[.][A-Za-z]+$')
);

-- Room Types Table: Defines categories of rooms (e.g., Single, Double, Suite).
CREATE TABLE room_types (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    capacity SMALLINT NOT NULL,

    CONSTRAINT capacity_must_be_positive CHECK (capacity > 0)
);

-- Rooms Table: Represents individual physical rooms in the hotel.
CREATE TABLE rooms (
    id SERIAL PRIMARY KEY,
    room_number VARCHAR(10) NOT NULL UNIQUE,
    room_type_id INT NOT NULL REFERENCES room_types(id) ON DELETE RESTRICT,
    price_per_night NUMERIC(10, 2) NOT NULL,
    -- Operational status, distinct from booking availability
    status VARCHAR(50) NOT NULL DEFAULT 'available' CHECK (status IN ('available', 'under_maintenance', 'out_of_service')),

    CONSTRAINT price_must_be_non_negative CHECK (price_per_night >= 0)
);

-- Bookings Table: The core transactional table, linking guests to rooms for a specific duration.
CREATE TABLE bookings (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    guest_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    room_id INT NOT NULL REFERENCES rooms(id) ON DELETE RESTRICT,
    check_in_date DATE NOT NULL,
    check_out_date DATE NOT NULL,
    total_amount NUMERIC(10, 2) NOT NULL,
    status booking_status NOT NULL DEFAULT 'pending',
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    -- Constraint to ensure check-out is after check-in
    CONSTRAINT valid_date_range CHECK (check_out_date > check_in_date),

    -- Constraint to prevent double booking.
    -- This uses a GIST index on a date range to ensure no two 'confirmed' or 'checked_in' bookings
    -- for the same room have overlapping time periods.
    EXCLUDE USING gist (
        room_id WITH =,
        DATERANGE(check_in_date, check_out_date, '[]') WITH &&
    ) WHERE (status IN ('confirmed', 'checked_in'))
);

-- Services Table: A list of all available hotel services (e.g., Room Service, Laundry).
CREATE TABLE services (
    id SERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL UNIQUE,
    description TEXT,
    price NUMERIC(10, 2) NOT NULL,

    CONSTRAINT service_price_must_be_non_negative CHECK (price >= 0)
);

-- Booking Services Table: A junction table linking services ordered to a specific booking.
CREATE TABLE booking_services (
    id SERIAL PRIMARY KEY,
    booking_id UUID NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
    service_id INT NOT NULL REFERENCES services(id) ON DELETE RESTRICT,
    quantity INT NOT NULL DEFAULT 1,
    price_at_time_of_order NUMERIC(10, 2) NOT NULL, -- Price is captured at order time
    ordered_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),

    CONSTRAINT quantity_must_be_positive CHECK (quantity > 0)
);

-- Payments Table: Records all payment transactions related to a booking.
CREATE TABLE payments (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    booking_id UUID NOT NULL REFERENCES bookings(id) ON DELETE CASCADE,
    amount NUMERIC(10, 2) NOT NULL,
    payment_method VARCHAR(50) NOT NULL, -- e.g., 'Credit Card', 'Cash', 'Bank Transfer'
    status payment_status NOT NULL DEFAULT 'pending',
    processed_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    transaction_id VARCHAR(255), -- For external payment gateway reference

    CONSTRAINT payment_amount_must_be_positive CHECK (amount > 0)
);

-- Audit Logs Table: Tracks significant changes made, typically by admins.
CREATE TABLE audit_logs (
    id BIGSERIAL PRIMARY KEY,
    user_id UUID REFERENCES users(id) ON DELETE SET NULL, -- Keep log even if user is deleted
    action VARCHAR(50) NOT NULL, -- e.g., 'UPDATE_BOOKING_STATUS', 'CREATE_USER'
    table_name VARCHAR(100) NOT NULL,
    record_id VARCHAR(255), -- Can store UUID or integer IDs as string
    old_values JSONB,
    new_values JSONB,
    timestamp TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    description TEXT -- Human-readable description of the change
);


-- INDEX RECOMMENDATIONS
-- Indexes are crucial for query performance.

-- On 'users' table for fast login (email lookup) and filtering by role.
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_role ON users(role);

-- On 'rooms' table for finding rooms of a certain type.
CREATE INDEX idx_rooms_room_type_id ON rooms(room_type_id);

-- On 'bookings' table for common queries.
-- The GIST index for double-booking prevention already covers room_id and date ranges.
-- Additional indexes for finding a user's bookings and by status are useful.
CREATE INDEX idx_bookings_guest_id ON bookings(guest_id);
CREATE INDEX idx_bookings_status ON bookings(status);
CREATE INDEX idx_bookings_date_range ON bookings(check_in_date, check_out_date);

-- On junction and transactional tables for joining with their parent tables.
CREATE INDEX idx_booking_services_booking_id ON booking_services(booking_id);
CREATE INDEX idx_booking_services_service_id ON booking_services(service_id);
CREATE INDEX idx_payments_booking_id ON payments(booking_id);

-- On 'audit_logs' for filtering by user, table, or time.
CREATE INDEX idx_audit_logs_user_id ON audit_logs(user_id);
CREATE INDEX idx_audit_logs_table_name_record_id ON audit_logs(table_name, record_id);
CREATE INDEX idx_audit_logs_timestamp ON audit_logs(timestamp);

-- End of Schema Definition

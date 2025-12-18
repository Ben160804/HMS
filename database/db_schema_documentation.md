# Hotel Management System: Database Schema Documentation

This document provides a detailed explanation of the PostgreSQL database schema designed for the Hotel Management System.

## Design Philosophy

The schema is designed with the following principles in mind:
- **Normalization:** Tables are normalized to reduce data redundancy and improve data integrity.
- **Data Integrity:** Extensive use of `FOREIGN KEY`, `CHECK`, and `UNIQUE` constraints to ensure the data is valid and consistent.
- **Scalability:** Use of appropriate data types (`UUID`, `TIMESTAMPTZ`, `NUMERIC`) and indexing strategies to support a production environment.
- **Security:** No plaintext passwords. The `users` table includes a `password_hash` column, and an `audit_logs` table is included for tracking important actions.
- **Business Logic in DB:** Complex rules like double-booking prevention are enforced at the database level for maximum robustness.

---

## Table Definitions

### `users`

Stores information about all individuals who can log into the system, including guests, staff, and administrators.

| Column        | Data Type   | Constraints                               | Description                                                                 |
|---------------|-------------|-------------------------------------------|-----------------------------------------------------------------------------|
| `id`          | `UUID`      | `PRIMARY KEY`, `DEFAULT uuid_generate_v4()` | Unique identifier for the user. `UUID` is used to prevent guessable IDs.    |
| `full_name`   | `VARCHAR(255)`| `NOT NULL`                                | The user's full name.                                                       |
| `email`       | `VARCHAR(255)`| `NOT NULL`, `UNIQUE`, `CHECK`             | The user's email address, used for login. Must be unique and well-formed.   |
| `password_hash`| `VARCHAR(255)`| `NOT NULL`                                | The hashed and salted password. **NEVER** store passwords in plaintext.     |
| `role`        | `user_role` | `NOT NULL`, `DEFAULT 'guest'`             | The user's role (`guest`, `staff`, `admin`), controlling their permissions. |
| `created_at`  | `TIMESTAMPTZ` | `NOT NULL`, `DEFAULT NOW()`               | Timestamp of when the user account was created.                             |
| `updated_at`  | `TIMESTAMPTZ` | `NOT NULL`, `DEFAULT NOW()`               | Timestamp of the last update to the user's record.                          |

### `room_types`

Defines the different categories of rooms available in the hotel.

| Column        | Data Type    | Constraints               | Description                                         |
|---------------|--------------|---------------------------|-----------------------------------------------------|
| `id`          | `SERIAL`     | `PRIMARY KEY`             | Unique identifier for the room type.                |
| `name`        | `VARCHAR(100)`| `NOT NULL`, `UNIQUE`      | The name of the room type (e.g., "Deluxe King").    |
| `description` | `TEXT`       |                           | A detailed description of the room type.            |
| `capacity`    | `SMALLINT`   | `NOT NULL`, `CHECK (> 0)` | The maximum number of occupants for this room type. |

### `rooms`

Represents the individual, physical rooms in the hotel.

| Column            | Data Type        | Constraints                               | Description                                                                                             |
|-------------------|------------------|-------------------------------------------|---------------------------------------------------------------------------------------------------------|
| `id`              | `SERIAL`         | `PRIMARY KEY`                             | Unique identifier for the room.                                                                         |
| `room_number`     | `VARCHAR(10)`    | `NOT NULL`, `UNIQUE`                      | The publicly visible room number (e.g., "101", "PH-2").                                                 |
| `room_type_id`    | `INT`            | `NOT NULL`, `FOREIGN KEY (room_types)`    | Links to the `room_types` table to define what kind of room this is.                                    |
| `price_per_night` | `NUMERIC(10, 2)` | `NOT NULL`, `CHECK (>= 0)`                | The nightly rate for this specific room. Allows for price variations within the same room type.         |
| `status`          | `VARCHAR(50)`    | `NOT NULL`, `DEFAULT 'available'`         | The operational status of the room (e.g., `available`, `under_maintenance`). This is not for booking availability. |

### `bookings`

The central table that connects a guest (`users`) to a `rooms` for a specific date range.

| Column           | Data Type        | Constraints                               | Description                                                                                                                            |
|------------------|------------------|-------------------------------------------|----------------------------------------------------------------------------------------------------------------------------------------|
| `id`             | `UUID`           | `PRIMARY KEY`, `DEFAULT uuid_generate_v4()` | Unique identifier for the booking.                                                                                                     |
| `guest_id`       | `UUID`           | `NOT NULL`, `FOREIGN KEY (users)`         | The user who made the booking.                                                                                                         |
| `room_id`        | `INT`            | `NOT NULL`, `FOREIGN KEY (rooms)`         | The specific room that was booked.                                                                                                     |
| `check_in_date`  | `DATE`           | `NOT NULL`                                | The first day of the booking.                                                                                                          |
| `check_out_date` | `DATE`           | `NOT NULL`                                | The day the guest is scheduled to depart. The last night of the stay is `check_out_date - 1 day`.                                      |
| `total_amount`   | `NUMERIC(10, 2)` | `NOT NULL`                                | The calculated total cost for the room stay, excluding additional services.                                                            |
| `status`         | `booking_status` | `NOT NULL`, `DEFAULT 'pending'`           | The current state of the booking (`pending`, `confirmed`, `checked_in`, `checked_out`, `cancelled`).                                   |
| `created_at`     | `TIMESTAMPTZ`    | `NOT NULL`, `DEFAULT NOW()`               | Timestamp of when the booking was created.                                                                                             |
| `updated_at`     | `TIMESTAMPTZ`    | `NOT NULL`, `DEFAULT NOW()`               | Timestamp of the last update to the booking.                                                                                           |
| **Constraint**   | `CHECK`          | `check_out_date > check_in_date`          | Ensures that a booking's duration is at least one day.                                                                                 |
| **Constraint**   | `EXCLUDE`        | `USING gist`                              | **Crucial:** Prevents any two active bookings for the same room from having overlapping date ranges, thereby preventing double-booking. |

### `services`

A catalog of additional services the hotel offers.

| Column        | Data Type        | Constraints                  | Description                                        |
|---------------|------------------|------------------------------|----------------------------------------------------|
| `id`          | `SERIAL`         | `PRIMARY KEY`                | Unique identifier for the service.                 |
| `name`        | `VARCHAR(100)`   | `NOT NULL`, `UNIQUE`         | The name of the service (e.g., "Airport Transfer"). |
| `description` | `TEXT`           |                              | A detailed description of the service.             |
| `price`       | `NUMERIC(10, 2)` | `NOT NULL`, `CHECK (>= 0)`   | The price of the service.                          |

### `booking_services`

A junction table that records which services have been added to a specific booking.

| Column                     | Data Type        | Constraints                           | Description                                                              |
|----------------------------|------------------|---------------------------------------|--------------------------------------------------------------------------|
| `id`                       | `SERIAL`         | `PRIMARY KEY`                         | Unique identifier for this service order line item.                      |
| `booking_id`               | `UUID`           | `NOT NULL`, `FOREIGN KEY (bookings)`  | Links to the booking that this service is for.                           |
| `service_id`               | `INT`            | `NOT NULL`, `FOREIGN KEY (services)`  | Links to the service that was ordered.                                   |
| `quantity`                 | `INT`            | `NOT NULL`, `DEFAULT 1`, `CHECK (> 0)`| The quantity of the service ordered.                                     |
| `price_at_time_of_order`   | `NUMERIC(10, 2)` | `NOT NULL`                            | The price of the service when it was ordered, to protect against future price changes. |
| `ordered_at`               | `TIMESTAMPTZ`    | `NOT NULL`, `DEFAULT NOW()`           | Timestamp of when the service was added to the booking.                  |

### `payments`

Records payment transactions made against a booking. A booking can have multiple payments.

| Column           | Data Type        | Constraints                           | Description                                                              |
|------------------|------------------|---------------------------------------|--------------------------------------------------------------------------|
| `id`             | `UUID`           | `PRIMARY KEY`, `DEFAULT uuid_generate_v4()` | Unique identifier for the payment transaction.                           |
| `booking_id`     | `UUID`           | `NOT NULL`, `FOREIGN KEY (bookings)`  | The booking this payment is for.                                         |
| `amount`         | `NUMERIC(10, 2)` | `NOT NULL`, `CHECK (> 0)`             | The amount of money that was paid.                                       |
| `payment_method` | `VARCHAR(50)`    | `NOT NULL`                            | How the payment was made (e.g., "Credit Card", "Cash").                  |
| `status`         | `payment_status` | `NOT NULL`, `DEFAULT 'pending'`       | The status of the payment (`pending`, `successful`, `failed`).           |
| `processed_at`   | `TIMESTAMPTZ`    | `NOT NULL`, `DEFAULT NOW()`           | Timestamp of when the payment was processed.                             |
| `transaction_id` | `VARCHAR(255)`   |                                       | An optional reference ID from an external payment gateway.               |

### `audit_logs`

Tracks important changes to the database, providing an audit trail for administrative review.

| Column        | Data Type     | Constraints                      | Description                                                              |
|---------------|---------------|----------------------------------|--------------------------------------------------------------------------|
| `id`          | `BIGSERIAL`   | `PRIMARY KEY`                    | Unique identifier for the log entry.                                     |
| `user_id`     | `UUID`        | `FOREIGN KEY (users)`            | The user who performed the action. `SET NULL` on user deletion to keep logs. |
| `action`      | `VARCHAR(50)` | `NOT NULL`                       | A short code for the action performed (e.g., `UPDATE_STATUS`).           |
| `table_name`  | `VARCHAR(100)`| `NOT NULL`                       | The name of the table that was affected.                                 |
| `record_id`   | `VARCHAR(255)`|                                  | The primary key of the record that was changed.                          |
| `old_values`  | `JSONB`       |                                  | A JSON object containing the state of the data *before* the change.      |
| `new_values`  | `JSONB`       |                                  | A JSON object containing the state of the data *after* the change.       |
| `timestamp`   | `TIMESTAMPTZ` | `NOT NULL`, `DEFAULT NOW()`      | Timestamp of when the action occurred.                                   |
| `description` | `TEXT`        |                                  | A human-readable summary of the change.                                  |

---

## Indexing Strategy

Indexes are created to speed up common query patterns:
- **`users(email)`**: For fast lookups during user login.
- **`bookings(guest_id)`**: To quickly find all bookings for a specific guest.
- **`bookings(check_in_date, check_out_date)`**: To efficiently query for bookings within a certain date range.
- **`audit_logs(timestamp)`**: To query audit history chronologically.
- **Foreign Key Indexes**: Most foreign key columns are indexed to improve the performance of `JOIN` operations.
- **GIST Index on `bookings`**: This is a special index required by the `EXCLUDE` constraint and is the key to preventing double-bookings efficiently.

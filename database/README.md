# Hotel Management System (HMS) Database

This repository contains the PostgreSQL database schema for a comprehensive Hotel Management System. It includes the schema definition, sample data, and a Docker-based setup for easy development and testing.

## Quick Start with Docker

The easiest way to get the database up and running is with Docker and Docker Compose.

### Prerequisites

- [Docker](https://docs.docker.com/get-docker/)
- [Docker Compose](https://docs.docker.com/compose/install/)

### 1. Start the Database

From the root of the project directory, run the following command:

```bash
docker-compose up -d
```

This will start two services:
- A PostgreSQL database container.
- An Adminer container for easy web-based database management.

On the first run, the database will be automatically created and populated with the schema from `db_schema.sql` and sample data from `sample_data.sql`.

### 2. Access the Database

You can connect to the database in two ways:

#### Via Adminer (Web UI)

1.  Open your web browser to [http://localhost:8080](http://localhost:8080).
2.  Use the following credentials to log in:
    - **System:** `PostgreSQL`
    - **Server:** `db`
    - **Username:** `hms_user`
    - **Password:** `hms_password`
    - **Database:** `hms_db`

#### Via `psql` (Command Line)

You can connect directly from your terminal:

```bash
psql -h localhost -p 5432 -U hms_user -d hms_db
```
When prompted, the password is `hms_password`.

### 3. Stop the Database

To stop the containers and shut down the environment, run:

```bash
docker-compose down
```
*To remove the persisted data volume as well, run `docker-compose down -v`.*

---

## Developer Guide: Connecting Your Application

Once the database is running via Docker, your Hotel Management System application can connect to it using the following standard PostgreSQL connection parameters.

The `hms_user` provided in this setup is the owner of the `hms_db` database and has full read/write permissions by default.

### Connection Parameters

- **Host:** `localhost`
- **Port:** `5432`
- **Database Name:** `hms_db`
- **Username:** `hms_user`
- **Password:** `hms_password`

### Connection String Example

Most applications and libraries can connect using a standard connection URI. For this setup, the URI would be:

```
postgresql://hms_user:hms_password@localhost:5432/hms_db
```

You can use these details in your application's configuration file (e.g., `.env`, `application.properties`, `config.py`) to establish a connection.

---

## Schema and Data Files

- **Schema Definition:** The complete database schema is defined in `db_schema.sql`.
- **Schema Documentation:** Detailed documentation for each table, column, and constraint can be found in `db_schema_documentation.md`.
- **Sample Data:** The `sample_data.sql` script provides a set of initial data for demonstration purposes.
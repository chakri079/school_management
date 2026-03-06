# School Management API

A RESTful API built with **Node.js**, **Express.js**, and **MySQL** for managing school data with proximity-based listing.

---

## Features

- **Add School** — `POST /addSchool` — Insert a new school with full input validation
- **List Schools** — `GET /listSchools` — Fetch all schools sorted by distance from user using the Haversine formula
- MySQL connection pooling via `mysql2`
- Environment-based configuration

---

## Prerequisites

| Requirement | Version |
|-------------|---------|
| Node.js     | ≥ 16.0  |
| MySQL       | ≥ 5.7   |

---

## Setup

### 1. Clone / navigate to the project

```bash
cd school_management
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Copy the example file and update it with your MySQL credentials:

```bash
copy .env.example .env
```

Edit `.env`:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=your_password_here
DB_NAME=school_db
```

### 4. Create the database and table

Connect to MySQL and run the schema script:

```bash
mysql -u root -p < schema.sql
```

Or paste the contents of `schema.sql` directly into MySQL Workbench / phpMyAdmin.

### 5. Start the server

```bash
npm start
```

You should see:

```
✅  MySQL connected successfully
🚀  School Management API running on http://localhost:3000
    POST  http://localhost:3000/addSchool
    GET   http://localhost:3000/listSchools?latitude=<lat>&longitude=<lon>
```

---

## API Reference

### `POST /addSchool`

Adds a new school to the database.

**Request Body** (JSON):

| Field     | Type   | Required | Description                     |
|-----------|--------|----------|---------------------------------|
| name      | string | ✅       | Name of the school              |
| address   | string | ✅       | Physical address                |
| latitude  | float  | ✅       | Latitude (-90 to 90)            |
| longitude | float  | ✅       | Longitude (-180 to 180)         |

**Success Response** `201`:

```json
{
  "success": true,
  "message": "School added successfully",
  "data": {
    "id": 1,
    "name": "Green Valley School",
    "address": "123 Main Street, Delhi",
    "latitude": 28.7041,
    "longitude": 77.1025
  }
}
```

**Error Response** `400`:

```json
{
  "success": false,
  "message": "Validation failed",
  "errors": ["latitude must be a valid number between -90 and 90"]
}
```

---

### `GET /listSchools`

Returns all schools sorted by proximity to the user's location.

**Query Parameters**:

| Parameter | Type  | Required | Description         |
|-----------|-------|----------|---------------------|
| latitude  | float | ✅       | User's latitude     |
| longitude | float | ✅       | User's longitude    |

**Example Request**:

```
GET /listSchools?latitude=28.6139&longitude=77.2090
```

**Success Response** `200`:

```json
{
  "success": true,
  "count": 2,
  "user_location": { "latitude": 28.6139, "longitude": 77.209 },
  "data": [
    {
      "id": 3,
      "name": "City Central School",
      "address": "Connaught Place, New Delhi",
      "latitude": 28.6315,
      "longitude": 77.2167,
      "distance_km": 2.1832
    },
    {
      "id": 1,
      "name": "Green Valley School",
      "address": "123 Main Street, Delhi",
      "latitude": 28.7041,
      "longitude": 77.1025,
      "distance_km": 11.4207
    }
  ]
}
```

---

## Project Structure

```
school_management/
├── src/
│   ├── app.js            # Express app (middleware + routes)
│   ├── db.js             # MySQL connection pool
│   └── routes/
│       └── schools.js    # /addSchool and /listSchools handlers
├── index.js              # Server entry point
├── schema.sql            # Database DDL
├── .env                  # Environment variables (not committed)
├── .env.example          # Environment template
├── package.json
├── school_management.postman_collection.json
└── README.md
```

---

## Postman Collection

Import `school_management.postman_collection.json` into Postman to get pre-configured requests with example payloads and expected responses.

---

## Development

```bash
# Auto-restart on file changes (requires nodemon)
npm run dev
```

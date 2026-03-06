# School Management API

A RESTful API built with **Node.js** and **Express.js**, backed by **MySQL** (hosted on Railway), deployed on **Render**, and tested via **Postman**.

---

## Features

- **Add School** — `POST /addSchool` — Insert a new school with full input validation
- **List Schools** — `GET /listSchools` — Fetch all schools sorted by proximity using the Haversine formula
- MySQL connection pooling via `mysql2`
- Environment-based configuration

---

## Tech Stack

| Layer | Technology |
|---|---|
| Runtime | Node.js |
| Framework | Express.js |
| Database | MySQL (hosted on **Railway**) |
| Backend Hosting | **Render** |
| API Testing | **Postman** |

---

## Live API

Base URL: `https://school-management-api-21vs.onrender.com`

| Endpoint | Method | Description |
|---|---|---|
| `/` | GET | Health check |
| `/addSchool` | POST | Add a new school |
| `/listSchools` | GET | List schools sorted by proximity |

---

## Local Setup

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

```bash
copy .env.example .env
```

Edit `.env` with your MySQL credentials:

```env
PORT=3000
DB_HOST=your_railway_host
DB_PORT=3306
DB_USER=your_railway_user
DB_PASSWORD=your_railway_password
DB_NAME=school_db
```

### 3. Apply the database schema

```bash
mysql -u root -p < schema.sql
```

### 4. Start the server

```bash
npm start
```

---

## API Reference

### `POST /addSchool`

**Request Body** (JSON):

| Field | Type | Required | Description |
|---|---|---|---|
| name | string | ✅ | Name of the school |
| address | string | ✅ | Physical address |
| latitude | float | ✅ | Latitude (-90 to 90) |
| longitude | float | ✅ | Longitude (-180 to 180) |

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

---

### `GET /listSchools`

**Query Parameters**:

| Parameter | Type | Required |
|---|---|---|
| latitude | float | ✅ |
| longitude | float | ✅ |

**Example**: `GET /listSchools?latitude=28.6139&longitude=77.2090`

**Success Response** `200`:
```json
{
  "success": true,
  "count": 2,
  "user_location": { "latitude": 28.6139, "longitude": 77.209 },
  "data": [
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

## Postman Testing

Import `school_management.postman_collection.json` into Postman.

Set the `base_url` collection variable to:
- **Local**: `http://localhost:3000`
- **Live**: `https://school-management-api-21vs.onrender.com`

The collection includes 8 pre-built requests covering both success and validation-error scenarios.

---

## Project Structure

```
school_management/
├── src/
│   ├── app.js                 # Express app, middleware, routes
│   ├── db.js                  # MySQL connection pool
│   └── routes/schools.js      # API handlers + Haversine formula
├── index.js                   # Server entry point
├── schema.sql                 # Database DDL
├── render.yaml                # Render deployment blueprint
├── .env.example               # Environment template
├── package.json
├── school_management.postman_collection.json
└── README.md
```

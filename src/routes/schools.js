'use strict';

const express = require('express');
const router = express.Router();
const pool = require('../db');

/* ─────────────────────────────────────────────
   Haversine Formula
   Returns distance in kilometres between two
   (lat, lon) coordinate pairs.
───────────────────────────────────────────── */
function haversineDistance(lat1, lon1, lat2, lon2) {
    const R = 6371;                          // Earth's radius in km
    const toRad = (deg) => (deg * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a =
        Math.sin(dLat / 2) * Math.sin(dLat / 2) +
        Math.cos(toRad(lat1)) *
        Math.cos(toRad(lat2)) *
        Math.sin(dLon / 2) *
        Math.sin(dLon / 2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
}

/* ─────────────────────────────────────────────
   Validation helpers
───────────────────────────────────────────── */
function isNonEmptyString(value) {
    return typeof value === 'string' && value.trim().length > 0;
}

function isValidCoordinate(value) {
    const num = Number(value);
    return !isNaN(num) && isFinite(num);
}

function isValidLatitude(value) {
    const num = Number(value);
    return isValidCoordinate(value) && num >= -90 && num <= 90;
}

function isValidLongitude(value) {
    const num = Number(value);
    return isValidCoordinate(value) && num >= -180 && num <= 180;
}

/* ═══════════════════════════════════════════
   POST /addSchool
   Validates payload and inserts a new school.
═══════════════════════════════════════════ */
router.post('/addSchool', async (req, res) => {
    try {
        const { name, address, latitude, longitude } = req.body;

        // ── Field presence check ──────────────────
        const missingFields = [];
        if (name === undefined || name === null) missingFields.push('name');
        if (address === undefined || address === null) missingFields.push('address');
        if (latitude === undefined || latitude === null) missingFields.push('latitude');
        if (longitude === undefined || longitude === null) missingFields.push('longitude');

        if (missingFields.length > 0) {
            return res.status(400).json({
                success: false,
                message: `Missing required fields: ${missingFields.join(', ')}`,
            });
        }

        // ── Type / value validation ───────────────
        const errors = [];

        if (!isNonEmptyString(name)) {
            errors.push('name must be a non-empty string');
        }

        if (!isNonEmptyString(address)) {
            errors.push('address must be a non-empty string');
        }

        if (!isValidLatitude(latitude)) {
            errors.push('latitude must be a valid number between -90 and 90');
        }

        if (!isValidLongitude(longitude)) {
            errors.push('longitude must be a valid number between -180 and 180');
        }

        if (errors.length > 0) {
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors,
            });
        }

        // ── Insert into DB ────────────────────────
        const sql = `
      INSERT INTO schools (name, address, latitude, longitude)
      VALUES (?, ?, ?, ?)
    `;
        const [result] = await pool.execute(sql, [
            name.trim(),
            address.trim(),
            parseFloat(latitude),
            parseFloat(longitude),
        ]);

        return res.status(201).json({
            success: true,
            message: 'School added successfully',
            data: {
                id: result.insertId,
                name: name.trim(),
                address: address.trim(),
                latitude: parseFloat(latitude),
                longitude: parseFloat(longitude),
            },
        });
    } catch (err) {
        console.error('[addSchool] Error:', err.message);
        return res.status(500).json({
            success: false,
            message: 'Internal server error',
        });
    }
});

/* ═══════════════════════════════════════════
   GET /listSchools
   Returns all schools sorted by proximity
   to the user's location (lat + lon query params).
═══════════════════════════════════════════ */
router.get('/listSchools', async (req, res) => {
    try {
        const { latitude, longitude } = req.query;

        // ── Parameter presence check ──────────────
        const missingParams = [];
        if (latitude === undefined || latitude === '') missingParams.push('latitude');
        if (longitude === undefined || longitude === '') missingParams.push('longitude');

        if (missingParams.length > 0) {
            return res.status(400).json({
                success: false,
                message: `Missing required query parameters: ${missingParams.join(', ')}`,
            });
        }

        // ── Type / value validation ───────────────
        const errors = [];

        if (!isValidLatitude(latitude)) {
            errors.push('latitude must be a valid number between -90 and 90');
        }

        if (!isValidLongitude(longitude)) {
            errors.push('longitude must be a valid number between -180 and 180');
        }

        if (errors.length > 0) {
            return res.status(400).json({
                success: false,
                message: 'Validation failed',
                errors,
            });
        }

        const userLat = parseFloat(latitude);
        const userLon = parseFloat(longitude);

        // ── Fetch all schools ─────────────────────
        const [rows] = await pool.execute(
            'SELECT id, name, address, latitude, longitude FROM schools'
        );

        // ── Calculate distance and sort ───────────
        const schoolsWithDistance = rows.map((school) => ({
            ...school,
            distance_km: parseFloat(
                haversineDistance(userLat, userLon, school.latitude, school.longitude).toFixed(4)
            ),
        }));

        schoolsWithDistance.sort((a, b) => a.distance_km - b.distance_km);

        return res.status(200).json({
            success: true,
            count: schoolsWithDistance.length,
            user_location: { latitude: userLat, longitude: userLon },
            data: schoolsWithDistance,
        });
    } catch (err) {
        console.error('[listSchools] Error:', err.message);
        return res.status(500).json({
            success: false,
            message: 'Internal server error',
        });
    }
});

module.exports = router;

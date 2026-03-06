'use strict';

const express = require('express');
const bodyParser = require('body-parser');
const schoolsRouter = require('./routes/schools');

const app = express();

// ── Middleware ────────────────────────────────
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// ── Health check ──────────────────────────────
app.get('/', (_req, res) => {
    res.json({
        success: true,
        message: 'School Management API is running',
        version: '1.0.0',
        endpoints: {
            addSchool: 'POST /addSchool',
            listSchools: 'GET  /listSchools?latitude=<lat>&longitude=<lon>',
        },
    });
});

// ── API Routes ────────────────────────────────
app.use('/', schoolsRouter);

// ── 404 handler ───────────────────────────────
app.use((_req, res) => {
    res.status(404).json({ success: false, message: 'Route not found' });
});

// ── Global error handler ──────────────────────
// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
    console.error('[Global Error]', err.stack);
    res.status(500).json({ success: false, message: 'Internal server error' });
});

module.exports = app;

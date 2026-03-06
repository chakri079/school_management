'use strict';

const mysql = require('mysql2/promise');
require('dotenv').config();

/**
 * MySQL connection pool.
 * Using a pool ensures connections are reused rather than
 * opened/closed on every request.
 */
const pool = mysql.createPool({
  host:               process.env.DB_HOST     || 'localhost',
  port:               parseInt(process.env.DB_PORT || '3306', 10),
  user:               process.env.DB_USER     || 'root',
  password:           process.env.DB_PASSWORD || '',
  database:           process.env.DB_NAME     || 'school_db',
  waitForConnections: true,
  connectionLimit:    10,
  queueLimit:         0,
  timezone:           'Z',
});

module.exports = pool;

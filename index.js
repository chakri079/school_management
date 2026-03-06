'use strict';

require('dotenv').config();

const app = require('./src/app');
const pool = require('./src/db');

const PORT = parseInt(process.env.PORT || '3000', 10);

// Verify DB connectivity on startup before accepting traffic
(async () => {
    try {
        const conn = await pool.getConnection();
        console.log('✅  MySQL connected successfully');
        conn.release();

        app.listen(PORT, () => {
            console.log(`🚀  School Management API running on http://localhost:${PORT}`);
            console.log(`    POST  http://localhost:${PORT}/addSchool`);
            console.log(`    GET   http://localhost:${PORT}/listSchools?latitude=<lat>&longitude=<lon>`);
        });
    } catch (err) {
        console.error('❌  Failed to connect to MySQL:', err.message);
        console.error('    Please check your .env file and ensure MySQL is running.');
        process.exit(1);
    }
})();

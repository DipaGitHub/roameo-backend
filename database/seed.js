require('dotenv').config({ path: '../.env' });
const mysql = require('mysql2/promise');
const fs = require('fs');
const path = require('path');

async function seed() {
    const connection = await mysql.createConnection({
        host: process.env.DB_HOST || 'localhost',
        user: process.env.DB_USER || 'root',
        password: process.env.DB_PASSWORD || 'root',
        database: process.env.DB_NAME || 'roameo',
        port: process.env.DB_PORT || 3309,
        multipleStatements: true
    });

    try {
        const sql = fs.readFileSync(path.join(__dirname, 'dummy_data.sql'), 'utf-8');
        await connection.query(sql);
        console.log('Dummy data inserted successfully!');
    } catch (err) {
        console.error('Error seeding data:', err);
    } finally {
        await connection.end();
    }
}

seed();

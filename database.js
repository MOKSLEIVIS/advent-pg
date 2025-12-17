require('dotenv').config();

const { Pool } = require('pg');

const pool = new Pool({
    user: process.env.USER,
    host: process.env.HOST,
    database: process.env.DATABASE,
    password: process.env.PASSWORD,
    port: process.env.PORT,
    max: 5
});

process.on('exit', () => {
    pool.end();
});

process.on('uncaughtException', (error) => {
    console.log(error);
});

async function insertDay(date, title, text, tipPreview) {
    const client = await pool.connect();

    try {
        await client.query(`INSERT INTO tips (date, title, text, tip_preview) VALUES ($1, $2, $3, $4)`, [date, title, text, tipPreview]);

        return true;
    } catch (err) {
        console.log(err);

        return false;
    } finally {
        client.release();
    }
}

async function getAlldays() {
    const client = await pool.connect();

    try {
        const res = await client.query(`SELECT date, is_opened, tip_preview FROM tips`, []);

        return res.rows.length > 0 ? res.rows : null;
    } catch (err) {
        console.log(err);

        return null;
    } finally {
        client.release();
    }
}

async function openDay(day) {
    const client = await pool.connect();

    try {
        const res = await client.query(`UPDATE tips SET is_opened = true WHERE (SELECT EXTRACT('Day' FROM date) AS d) = $1 RETURNING title, text`, [day]);

        return res.rows.length > 0 ? res.rows : null;
    } catch (err) {
        console.log(err);

        return null;
    } finally {
        client.release();
    }
}

async function getDay(day) {
    const client = await pool.connect();

    try {
        const res = await client.query(`SELECT is_opened, text, title FROM tips WHERE (SELECT EXTRACT('Day' FROM date) AS d) = $1`, [day]);

        return res.rows.length > 0 ? res.rows[0] : null;
    } catch (err) {
        console.log(err);

        return null;
    } finally {
        client.release();
    }
}

async function updateDay(id, text, title, tipPreview) {
    const client = await pool.connect();

    try {
        await client.query(`UPDATE tips SET text = $2, title = $3, tip_preview = $4 WHERE id = $1`, [id, text, title, tipPreview]);
    
        return true;
    } catch (err) {
        console.log(err);

        return false;
    } finally {
        client.release();
    }
}

module.exports = { insertDay, getAlldays, openDay, getDay, updateDay };
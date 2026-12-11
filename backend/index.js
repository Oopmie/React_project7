require('dotenv').config()
const express = require("express")
const cors = require("cors")
const { Pool } = require("pg")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")


const app = express()

app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}))
app.use(express.json())

const pool = new Pool({
    user: process.env.DB_USER,
    host: process.env.DB_HOST,
    database: process.env.DB_NAME,
    password: process.env.DB_PASSWORD,
    port: process.env.DB_PORT
})

const JWT_SECRET = process.env.JWT_SECRET || process.env.DB_SECRET

if (!JWT_SECRET) {
    throw new Error('JWT_SECRET is required')
}

const PORT = 3000

app.get('/api/p1sec5', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM p1sec5 ORDER BY id ASC');
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: `Server error ${error.message}` });
    }
});

app.get('/api/p1sec6', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM p1sec6 ORDER BY id ASC');
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: `Server error ${error.message}` });
    }
});

app.get('/api/p1sec8', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM p1sec8 ORDER BY id ASC');
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: `Server error ${error.message}`});
    }
});

app.get('/api/p1sec9', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM p1sec9 ORDER BY id ASC');
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: `Server error ${error.message}` });
    }
});


app.get('/api/p2sec2', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM p2sec2 ORDER BY id ASC');
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: `Server error ${error.message}` });
    }
});

app.get('/api/p2sec3', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM p2sec3 ORDER BY id ASC');
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: `Server error ${error.message}` });
    }
});

app.get('/api/p2sec4', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM p2sec4 ORDER BY id ASC');
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: `Server error ${error.message}` });
    }
});

app.get('/api/p2sec5', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM p2sec5 ORDER BY id ASC');
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: `Server error ${error.message}` });
    }
});

app.get('/api/p2sec6', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM p2sec6 ORDER BY id ASC');
        res.json(result.rows);
    } catch (error) {
        res.status(500).json({ error: `Server error ${error.message}` });
    }
});


app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})
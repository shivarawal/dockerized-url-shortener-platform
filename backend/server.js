const express = require("express");
const { Client } = require("pg");

const app = express();

const client = new Client({
    host: "postgres-db",
    user: "urluser",
    password: "123456",
    database: "urldb",
    port: 5432,
});

client.connect()
    .then(() => {
        console.log("Connected to PostgreSQL");
    })
    .catch((err) => {
        console.error("Database connection error:", err);
    });

app.get("/", async (req, res) => {
    try {
        const result = await client.query("SELECT NOW()");
        res.json({
            message: "Docker URL Shortener Backend Running",
            database_time: result.rows[0],
        });
    } catch (err) {
        res.status(500).json({
            error: err.message,
        });
    }
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

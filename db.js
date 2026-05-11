const { Client } = require("pg");

const client = new Client({
    connectionString:
    "postgresql://neondb_owner:npg_0f4wHOKLsThP@ep-tiny-leaf-aqb0b0v0.c-8.us-east-1.aws.neon.tech/neondb?sslmode=require",
    ssl: {
        rejectUnauthorized: false
    }
});

client.connect()
    .then(() => {
        console.log("Connected to Neon PostgreSQL");
    })
    .catch((err) => {
        console.error("Database connection error", err);
    });

module.exports = client;
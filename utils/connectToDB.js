import pg from "pg";
import dotenv from "dotenv";

dotenv.config();

const requireEnvVars = ["PG_USER", "PG_PASSWORD", "PG_HOST", "PG_PORT", "PG_DATABASE"];

requireEnvVars.forEach((envVar) => {
    if (!process.env[envVar]) {
        throw new Error(`Missing environment variable: ${envVar}`);
        process.exit(1);
    }
});

const db = new pg.Pool({
    user: process.env.PG_USER,
    password: process.env.PG_PASSWORD,
    host: process.env.PG_HOST,
    port: process.env.PG_PORT,
    database: process.env.PG_DATABASE
});

db.connect()
    .then(() => console.log("Database connected"))
    .catch((err) => { console.log("Database connection error", err); process.exit(1); });

export const query = (text, params) => db.query(text, params);
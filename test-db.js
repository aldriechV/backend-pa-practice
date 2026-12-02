
// not relevant to the final deliverable
const db = require("./db");

async function testConnection() {
    try {
        const result = await db.query("SELECT NOW()");

        console.log("Connected to PostgreSQL!");
        console.log("Database time:", result.rows[0].now);

    } catch (error) {
        console.error("Database connection failed:", error.message);

    } finally {
        await db.end();
    }
}

testConnection();

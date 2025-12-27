import "dotenv/config";
import pkg from "pg";
const { Pool } = pkg;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

async function test() {
  const res = await pool.query("select 1");
  console.log("DB OK:", res.rows);
  process.exit(0);
}

test().catch(console.error);

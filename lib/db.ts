import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

export async function query(text: string, params?: unknown[]) {
  const client = await pool.connect();
  try {
    if (text.includes(";") && text.split(";").length > 2) {
      const statements = text.split(";").filter((stmt) => stmt.trim());
      let result = await client.query(statements[0].trim(), params);
      for (let i = 1; i < statements.length; i++) {
        if (statements[i].trim()) {
          result = await client.query(statements[i].trim(), params);
        }
      }
      return result;
    } else {
      const result = await client.query(text, params);
      return result;
    }
  } finally {
    client.release();
  }
}

export default pool;

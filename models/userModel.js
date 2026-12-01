// User Model: all SQL for the users table. Parameterized values only.
import pool from "../config/db.js";

// Columns that are safe to return to a client (no password_hash)
const PUBLIC_COLUMNS = "id, email, role, created_at AS \"createdAt\"";

// Used by login: includes password_hash so it can be compared.
// Returns the user, or null.
export async function findByEmail(email) {
  const result = await pool.query(
    "SELECT id, email, role, password_hash FROM users WHERE email = $1",
    [email]
  );
  return result.rows[0] ?? null;
}

// Returns the user without the password hash, or null
export async function findById(id) {
  const result = await pool.query(
    `SELECT ${PUBLIC_COLUMNS} FROM users WHERE id = $1`,
    [id]
  );
  return result.rows[0] ?? null;
}

// role is not given here: PostgreSQL uses the default 'user'
export async function create({ email, passwordHash }) {
  const result = await pool.query(
    `INSERT INTO users (email, password_hash)
     VALUES ($1, $2)
     RETURNING ${PUBLIC_COLUMNS}`,
    [email, passwordHash]
  );
  return result.rows[0];
}

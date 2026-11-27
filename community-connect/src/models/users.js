import { pool } from "../database.js";
import bcrypt from "bcrypt";

// Normalize email addresses before database operations.
function normalizeEmail(email) {
  return email.trim().toLowerCase();
}

// Create a registered user with a securely hashed password.
export async function createUser(data) {
  const firstName = data.firstName.trim();
  const lastName = data.lastName.trim();
  const email = normalizeEmail(data.email);
  const passwordHash = await bcrypt.hash(data.password, 12);

  const query = `
    INSERT INTO users (
      first_name,
      last_name,
      email,
      password_hash
    )
    VALUES ($1, $2, $3, $4)
    RETURNING id, first_name, last_name, email, role, created_at;
  `;

  const values = [
    firstName,
    lastName,
    email,
    passwordHash
  ];

  const result = await pool.query(query, values);
  return result.rows[0];
}

// Retrieve a user by email for authentication.
export async function getUserByEmail(email) {
  const query = `
    SELECT
      id,
      first_name,
      last_name,
      email,
      password_hash,
      role,
      created_at
    FROM users
    WHERE email = $1
    LIMIT 1;
  `;

  const result = await pool.query(query, [normalizeEmail(email)]);
  return result.rows[0];
}

// Retrieve a user by ID.
export async function getUserById(userId) {
  const query = `
    SELECT
      id,
      first_name,
      last_name,
      email,
      role,
      created_at
    FROM users
    WHERE id = $1
    LIMIT 1;
  `;

  const result = await pool.query(query, [userId]);
  return result.rows[0];
}

// Retrieve registered users for the administrator page.
export async function getAllUsers() {
  const query = `
    SELECT
      id,
      first_name,
      last_name,
      email,
      role,
      created_at
    FROM users
    ORDER BY created_at DESC, id DESC;
  `;

  const result = await pool.query(query);
  return result.rows;
}

// Compare a submitted password with its bcrypt hash.
export async function verifyPassword(password, passwordHash) {
  return bcrypt.compare(password, passwordHash);
}

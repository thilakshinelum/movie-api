// Auth Controller: registration, login and the current user.
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

import * as User from "../models/userModel.js";
import { JWT_SECRET, JWT_EXPIRES_IN } from "../config/auth.js";

const SALT_ROUNDS = 10;

// A real bcrypt hash of a random value. Used when the email is unknown,
// so a login takes about the same time whether the user exists or not.
const DUMMY_HASH = await bcrypt.hash("not-a-real-password", SALT_ROUNDS);

// POST /auth/register  { email, password }
export async function register(req, res) {
  const { email, password } = req.body;

  if (await User.findByEmail(email)) {
    return res.status(409).json({
      error: { code: "EMAIL_ALREADY_REGISTERED", message: "Email is already registered" },
    });
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);

  try {
    const user = await User.create({ email, passwordHash });
    // The response never contains the password or the hash
    res.status(201).json(user);
  } catch (error) {
    // Two registrations at the same moment: the UNIQUE constraint wins
    if (error.code === "23505") {
      return res.status(409).json({
        error: { code: "EMAIL_ALREADY_REGISTERED", message: "Email is already registered" },
      });
    }
    throw error;
  }
}

// POST /auth/login  { email, password } -> { token }
export async function login(req, res) {
  const { email, password } = req.body;

  const user = await User.findByEmail(email);
  const passwordMatches = await bcrypt.compare(
    password,
    user ? user.password_hash : DUMMY_HASH
  );

  // Same answer for an unknown email and a wrong password, so the API
  // does not reveal which emails are registered.
  if (!user || !passwordMatches) {
    return res.status(401).json({
      error: { code: "INVALID_CREDENTIALS", message: "Invalid email or password" },
    });
  }

  // The payload is signed, not encrypted: no password or hash in it
  const token = jwt.sign(
    { id: user.id, email: user.email, role: user.role },
    JWT_SECRET,
    { expiresIn: JWT_EXPIRES_IN, algorithm: "HS256" }
  );

  res.status(200).json({ token });
}

// GET /auth/me (optional extension): token contents and current database data
export async function me(req, res) {
  const user = await User.findById(req.user.id);
  if (!user) {
    return res.status(404).json({
      error: { code: "USER_NOT_FOUND", message: "User not found" },
    });
  }
  res.status(200).json({ tokenUser: req.user, databaseUser: user });
}

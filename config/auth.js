// JWT settings, read from .env (never hard-coded in the source code)
import "dotenv/config";

export const JWT_SECRET = process.env.JWT_SECRET;
export const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || "1h";

// Stop at startup instead of signing tokens with an empty secret
if (!JWT_SECRET) {
  throw new Error("JWT_SECRET is missing. Add it to the .env file.");
}

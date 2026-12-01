// Authentication: checks the JWT in "Authorization: Bearer <token>".
// On success the verified user is stored in req.user.
import jwt from "jsonwebtoken";
import { JWT_SECRET } from "../config/auth.js";

function sendUnauthorized(res, code, message) {
  // Tells the client which authentication scheme the API expects
  res.set("WWW-Authenticate", "Bearer");
  return res.status(401).json({ error: { code, message } });
}

export default function authenticate(req, res, next) {
  const header = req.get("Authorization") ?? "";
  const match = header.match(/^Bearer (\S+)$/);

  if (!match) {
    return sendUnauthorized(
      res,
      "AUTHENTICATION_REQUIRED",
      "A Bearer token is required"
    );
  }

  try {
    // Checks the signature and the expiry time. Only HS256 is accepted.
    const payload = jwt.verify(match[1], JWT_SECRET, {
      algorithms: ["HS256"],
    });

    req.user = { id: payload.id, email: payload.email, role: payload.role };
    next();
  } catch (error) {
    if (error.name === "TokenExpiredError") {
      return sendUnauthorized(res, "TOKEN_EXPIRED", "The token has expired");
    }
    return sendUnauthorized(res, "INVALID_TOKEN", "The token is invalid");
  }
}

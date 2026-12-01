// Joi schemas for the authentication endpoints
import Joi from "joi";

// Emails are stored trimmed and in lower case, so Joe@Example.com and
// joe@example.com are the same user.
const email = Joi.string().trim().lowercase().email().max(255);

export const registerSchema = Joi.object({
  email: email.required(),
  // bcrypt only uses the first 72 bytes of a password
  password: Joi.string().min(8).max(72).required(),
}).unknown(false);

export const loginSchema = Joi.object({
  email: email.required(),
  password: Joi.string().min(1).max(72).required(),
}).unknown(false);

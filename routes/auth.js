// Auth Router
import { Router } from "express";

import { register, login, me } from "../controllers/authController.js";
import validateBody from "../middleware/validateBody.js";
import authenticate from "../middleware/authenticate.js";
import { registerSchema, loginSchema } from "../validation/authValidation.js";

const router = Router();

router.post(
  "/register",
  validateBody(registerSchema, "Registration data is invalid"),
  register
);

router.post(
  "/login",
  validateBody(loginSchema, "Login data is invalid"),
  login
);

router.get("/me", authenticate, me);

export default router;

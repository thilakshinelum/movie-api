// Movie Router: the API map. Each line shows the request pipeline:
// authenticate -> authorize -> validation -> controller
//
// Access rules:
//   GET            public
//   POST/PUT/PATCH logged-in user (role user or admin)
//   DELETE         admin only
import { Router } from "express";

import {
  getMovies,
  getMovieById,
  addMovie,
  replaceMovie,
  updateMovie,
  deleteMovie,
} from "../controllers/movieController.js";
import authenticate from "../middleware/authenticate.js";
import authorize from "../middleware/authorize.js";
import validateMovieId from "../middleware/validateMovieId.js";
import validateMovie from "../middleware/validateMovie.js";
import {
  movieCreateSchema,
  movieUpdateSchema,
} from "../validation/movieValidation.js";

const router = Router();

// Public
router.get("/", getMovies);
router.get("/:id", validateMovieId, getMovieById);

// Logged-in users
router.post("/", authenticate, validateMovie(movieCreateSchema), addMovie);

router.put(
  "/:id",
  authenticate,
  validateMovieId,
  validateMovie(movieCreateSchema),
  replaceMovie
);

router.patch(
  "/:id",
  authenticate,
  validateMovieId,
  validateMovie(movieUpdateSchema),
  updateMovie
);

// Admin only
router.delete(
  "/:id",
  authenticate,
  authorize("admin"),
  validateMovieId,
  deleteMovie
);

export default router;

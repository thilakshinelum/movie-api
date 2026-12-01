// Runs a Joi schema against req.body before a Movie Controller.
// Usage in a router: validateMovie(movieCreateSchema)
import validateBody from "./validateBody.js";

export default function validateMovie(schema) {
  return validateBody(schema, "Movie data is invalid");
}

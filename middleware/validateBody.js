// Generic Joi body validation, used for movies and for auth requests.
// Usage in a router: validateBody(schema, "Login data is invalid")
import { joiOptions } from "../validation/movieValidation.js";

export default function validateBody(schema, message = "Request data is invalid") {
  return (req, res, next) => {
    // A request without a JSON body has no req.body: validate {} instead
    const { error, value } = schema.validate(req.body ?? {}, joiOptions);

    if (error) {
      return res.status(400).json({
        error: {
          code: "VALIDATION_ERROR",
          message,
          details: error.details.map((detail) => detail.message),
        },
      });
    }

    // Store the validated, normalized data (trimmed, lower-case email...)
    req.body = value;
    next();
  };
}

// Authorization: allows the request only for the given roles.
// Must run after authenticate. Usage: authorize("admin")
export default function authorize(...allowedRoles) {
  return (req, res, next) => {
    // Safety net in case authenticate was forgotten in the route
    if (!req.user) {
      return res.status(401).json({
        error: {
          code: "AUTHENTICATION_REQUIRED",
          message: "A Bearer token is required",
        },
      });
    }

    if (!allowedRoles.includes(req.user.role)) {
      return res.status(403).json({
        error: {
          code: "FORBIDDEN",
          message: "You do not have permission to perform this operation",
        },
      });
    }

    next();
  };
}

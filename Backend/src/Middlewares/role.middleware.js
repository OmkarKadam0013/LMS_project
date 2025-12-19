import { ApiError } from "../utils/ApiErrors.js";

export const authorizeRoles = (...allowedRoles) => {
  return (req, _, next) => {
    if (!allowedRoles.includes(req.user.role)) {
      throw new ApiError(403, "Forbidden: Access denied");
    }
    next();
  };
};

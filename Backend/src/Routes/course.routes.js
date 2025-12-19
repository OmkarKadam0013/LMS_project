import { Router } from "express";
import { verifyJWT } from "../Middlewares/auth.middleware.js";
import { authorizeRoles } from "../Middlewares/role.middleware.js";
import { USER_ROLES } from "../constants.js";
import {
  createCourse,
  getMyCourses,
  getAssignedCourses
} from "../Controllers/course.controller.js";

const router = Router();

// 🔒 Mentor-only
router.post(
  "/",
  verifyJWT,
  authorizeRoles(USER_ROLES.MENTOR),
  createCourse
);

router.get(
  "/my",
  verifyJWT,
  authorizeRoles(USER_ROLES.MENTOR),
  getMyCourses
);

// 🎓 Student-only
router.get(
  "/assigned",
  verifyJWT,
  authorizeRoles(USER_ROLES.STUDENT),
  getAssignedCourses
);

export default router;

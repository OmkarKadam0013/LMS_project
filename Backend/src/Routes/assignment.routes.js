import { Router } from "express";
import { verifyJWT } from "../Middlewares/auth.middleware.js";
import { authorizeRoles } from "../Middlewares/role.middleware.js";
import { USER_ROLES } from "../constants.js";
import { assignCourse } from "../Controllers/assignment.controller.js";

const router = Router();

router.use(verifyJWT, authorizeRoles(USER_ROLES.MENTOR));

router.post("/:courseId/assign", assignCourse);

export default router;

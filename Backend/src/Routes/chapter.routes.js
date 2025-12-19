import { Router } from "express";
import { verifyJWT } from "../Middlewares/auth.middleware.js";
import { authorizeRoles } from "../Middlewares/role.middleware.js";
import { USER_ROLES } from "../constants.js";
import { addChapter, getCourseChapters } from "../Controllers/chapter.controller.js";

const router = Router();

router.use(verifyJWT, authorizeRoles(USER_ROLES.MENTOR));

router.post("/:courseId/chapters", addChapter);
router.get("/:courseId/chapters", getCourseChapters);

export default router;

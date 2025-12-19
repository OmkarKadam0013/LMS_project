import { Router } from "express";
import { verifyJWT } from "../Middlewares/auth.middleware.js";
import { authorizeRoles } from "../Middlewares/role.middleware.js";
import { USER_ROLES } from "../constants.js";
import {
  completeChapter,
  getMyProgress
} from "../Controllers/progress.controller.js";

const router = Router();

router.use(verifyJWT, authorizeRoles(USER_ROLES.STUDENT));

router.post("/:chapterId/complete", completeChapter);
router.get("/my", getMyProgress);

export default router;

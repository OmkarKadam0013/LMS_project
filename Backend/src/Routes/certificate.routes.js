import { Router } from "express";
import { verifyJWT } from "../Middlewares/auth.middleware.js";
import { authorizeRoles } from "../Middlewares/role.middleware.js";
import { USER_ROLES } from "../constants.js";
import { getCertificate } from "../Controllers/certificate.controller.js";

const router = Router();

router.use(verifyJWT, authorizeRoles(USER_ROLES.STUDENT));

router.get("/:courseId", getCertificate);

export default router;

import { Router } from "express";
import { createMentor } from "../Controllers/admin.controller.js";
import { verifyJWT } from "../Middlewares/auth.middleware.js";
import { authorizeRoles } from "../Middlewares/role.middleware.js";

const router = Router();

router.post(
  "/create-mentor",
  verifyJWT,
  authorizeRoles("admin"),
  createMentor
);

export default router;

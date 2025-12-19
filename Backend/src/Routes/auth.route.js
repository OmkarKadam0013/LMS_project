import { Router } from "express";
import { registerStudent, login } from "../Controllers/auth.controller.js";

const router = Router();

router.post("/register", registerStudent);
router.post("/login", login);

export default router;

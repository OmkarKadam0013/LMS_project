import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"
import authRoutes from "./Routes/auth.route.js";
import { errorHandler } from "./Middlewares/error.middleware.js";
import path from "path";

const app = express()

app.use(cors())

app.use(express.json({limit: "16kb"}))
app.use(express.urlencoded({extended: true, limit: "16kb"}))
app.use(express.static("public"))
app.use(cookieParser())


// Routes

app.use("/certificates", express.static("Public/certificates"));

import courseRoutes from "./Routes/course.routes.js";
import chapterRoutes from "./Routes/chapter.routes.js";
import assignmentRoutes from "./Routes/assignment.routes.js";

import progressRoutes from "./Routes/progress.routes.js";

import certificateRoutes from "./Routes/certificate.routes.js";

import mentorProgressRoutes from "./Routes/mentorProgress.routes.js";
import adminRoutes from "./Routes/admin.routes.js";

app.use("/api/admin", adminRoutes);


app.use("/api/mentor", mentorProgressRoutes);

app.use("/api/certificates", certificateRoutes);

app.use("/api/progress", progressRoutes);

app.use("/api/courses", courseRoutes);
app.use("/api/courses", chapterRoutes);
app.use("/api/courses", assignmentRoutes);
app.use("/api/auth", authRoutes);

// Global
app.use(errorHandler);


export { app }
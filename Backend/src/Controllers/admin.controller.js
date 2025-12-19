import bcrypt from "bcryptjs";
import { User } from "../Models/user.model.js";
import { ApiError } from "../utils/ApiErrors.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/asyncHandler.js";

export const createMentor = asyncHandler(async (req, res) => {
  const { fullName, email, password } = req.body;

  if (!fullName || !email || !password) {
    throw new ApiError(400, "All fields are required");
  }

  const exists = await User.findOne({ email });
  if (exists) {
    throw new ApiError(400, "User already exists");
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const mentor = await User.create({
    fullName,
    email,
    password: hashedPassword,
    role: "mentor",
    isApproved: true // mentor can login immediately
  });

  return res.status(201).json(
    new ApiResponse(201, mentor, "Mentor created successfully")
  );
});

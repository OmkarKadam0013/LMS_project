import { User } from "../Models/user.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiErrors.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { hashPassword, comparePassword, generateAccessToken } from "../utils/auth.utils.js";
import { USER_ROLES } from "../constants.js";

/**
 * STUDENT REGISTRATION ONLY
 */
export const registerStudent = asyncHandler(async (req, res) => {
  const { fullName, email, password } = req.body;

  if (!fullName || !email || !password) {
    throw new ApiError(400, "All fields are required");
  }

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new ApiError(409, "User already exists");
  }

  const user = await User.create({
    fullName,
    email,
    password: await hashPassword(password),
    role: USER_ROLES.STUDENT
  });

  return res
    .status(201)
    .json(new ApiResponse(201, user, "Student registered successfully"));
});

/**
 * LOGIN (All roles)
 */
export const login = asyncHandler(async (req, res) => {
  const { email, password } = req.body;

  const user = await User.findOne({ email });
  if (!user) {
    throw new ApiError(401, "Invalid credentials");
  }

  const isPasswordValid = await comparePassword(password, user.password);
  if (!isPasswordValid) {
    throw new ApiError(401, "Invalid credentials");
  }

  if (user.role === USER_ROLES.MENTOR && !user.isApproved) {
    throw new ApiError(403, "Mentor account not approved by admin");
  }

  const token = generateAccessToken(user);

  return res.status(200).json(
    new ApiResponse(200, { token, role: user.role }, "Login successful")
  );
});

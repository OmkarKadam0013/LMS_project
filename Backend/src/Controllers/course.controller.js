import { Course } from "../Models/course.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiErrors.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { Assignment } from "../Models/assignment.model.js";

export const createCourse = asyncHandler(async (req, res) => {
  const { title, description } = req.body;

  if (!title || !description) {
    throw new ApiError(400, "Title and description are required");
  }

  const course = await Course.create({
    title,
    description,
    mentor: req.user._id
  });

  return res
    .status(201)
    .json(new ApiResponse(201, course, "Course created successfully"));
});

export const getMyCourses = asyncHandler(async (req, res) => {
  console.log("Actual checking", req.user._id);
  const courses = await Course.find({ mentor: req.user._id });

  return res
    .status(200)
    .json(new ApiResponse(200, courses, "Courses fetched successfully"));
});
export const getAssignedCourses = asyncHandler(async (req, res) => {
  const studentId = req.user._id;

  const assignments = await Assignment.find({ student: studentId })
    .populate("course");

  const courses = assignments.map(a => a.course);

  return res
    .status(200)
    .json(new ApiResponse(200, courses, "Assigned courses fetched"));
});
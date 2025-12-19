import { Course } from "../Models/course.model.js";
import { User } from "../Models/user.model.js";
import { Assignment } from "../Models/assignment.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiErrors.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { USER_ROLES } from "../constants.js";

export const assignCourse = asyncHandler(async (req, res) => {
  const { courseId } = req.params;
  const { studentIds } = req.body; // emails or IDs

  const course = await Course.findById(courseId);
  if (!course) {
    throw new ApiError(404, "Course not found");
  }

  // mentor ownership check
  if (course.mentor.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "You do not own this course");
  }

  // find students
  const students = await User.find({
    email: { $in: studentIds },
    role: USER_ROLES.STUDENT
  });

  if (students.length === 0) {
    throw new ApiError(400, "No valid students found");
  }

  const assignmentsToInsert = [];

  for (const student of students) {
    const exists = await Assignment.findOne({
      course: course._id,
      student: student._id
    });

    if (!exists) {
      assignmentsToInsert.push({
        course: course._id,
        student: student._id,
        assignedBy: req.user._id
      });
    }
  }

  if (assignmentsToInsert.length > 0) {
    await Assignment.insertMany(assignmentsToInsert);
  }

  // OPTIONAL: keep course.students in sync (not mandatory)
  const existingStudentIds = course.students || [];
  const newStudentIds = students.map((s) => s._id);

  course.students = Array.from(
    new Set([...existingStudentIds, ...newStudentIds])
  );

  await course.save();

  return res.status(200).json(
    new ApiResponse(200, null, "Course assigned successfully")
  );
});

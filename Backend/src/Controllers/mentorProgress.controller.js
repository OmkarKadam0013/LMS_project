import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiErrors.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { Course } from "../Models/course.model.js";
import { Progress } from "../Models/progress.model.js";
import { Chapter } from "../Models/chapter.model.js";
import { User } from "../Models/user.model.js";

export const getCourseProgressForMentor = asyncHandler(async (req, res) => {
  const { courseId } = req.params;

  // 🔐 Verify course ownership
  const course = await Course.findById(courseId);
  if (!course) {
    throw new ApiError(404, "Course not found");
  }

  if (course.mentor.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "You do not own this course");
  }

  const totalChapters = await Chapter.countDocuments({ course: courseId });

  const students = await User.find({
    _id: { $in: course.students }
  }).select("fullName email");

  const progressData = [];

  for (const student of students) {
    const completedCount = await Progress.countDocuments({
      student: student._id,
      course: courseId,
      completed: true
    });

    const percentage =
      totalChapters === 0
        ? 0
        : Math.round((completedCount / totalChapters) * 100);

    progressData.push({
      student,
      completedChapters: completedCount,
      totalChapters,
      completionPercentage: percentage
    });
  }

  return res.status(200).json(
    new ApiResponse(200, progressData, "Student progress fetched successfully")
  );
});

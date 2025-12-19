import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiErrors.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { Chapter } from "../Models/chapter.model.js";
import { Course } from "../Models/course.model.js";
import { Progress } from "../Models/progress.model.js";

export const completeChapter = asyncHandler(async (req, res) => {
  const { chapterId } = req.params;
  const studentId = req.user._id;

  const chapter = await Chapter.findById(chapterId);
  if (!chapter) {
    throw new ApiError(404, "Chapter not found");
  }

  const course = await Course.findById(chapter.course);
  if (!course) {
    throw new ApiError(404, "Course not found");
  }

  // 🔐 Check if course is assigned to student
  if (!course.students.includes(studentId)) {
    throw new ApiError(403, "You are not assigned to this course");
  }

  // 🔢 Find last completed chapter
  const lastCompleted = await Progress.findOne({
    student: studentId,
    course: course._id,
    completed: true
  }).sort({ createdAt: -1 });

  // 🚫 Sequential enforcement
  if (lastCompleted) {
    const lastChapter = await Chapter.findById(lastCompleted.chapter);
    if (chapter.order !== lastChapter.order + 1) {
      throw new ApiError(400, "You must complete chapters sequentially");
    }
  } else if (chapter.order !== 1) {
    throw new ApiError(400, "You must start from the first chapter");
  }

  // ✅ Mark chapter completed
  await Progress.create({
    student: studentId,
    course: course._id,
    chapter: chapter._id,
    completed: true,
    completedAt: new Date()
  });

  return res
    .status(200)
    .json(new ApiResponse(200, null, "Chapter completed successfully"));
});

export const getMyProgress = asyncHandler(async (req, res) => {
  const studentId = req.user._id;

  const progress = await Progress.find({ student: studentId })
    .populate("course", "title")
    .populate("chapter", "title order");

  return res
    .status(200)
    .json(new ApiResponse(200, progress, "Progress fetched successfully"));
});

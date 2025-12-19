import { Chapter } from "../Models/chapter.model.js";
import { Course } from "../Models/course.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiErrors.js";
import { ApiResponse } from "../utils/ApiResponse.js";

export const addChapter = asyncHandler(async (req, res) => {
  const { courseId } = req.params;
  const { title, description, videoUrl, image } = req.body;

  const course = await Course.findById(courseId);
  if (!course) {
    throw new ApiError(404, "Course not found");
  }

  // Mentor ownership check
  if (course.mentor.toString() !== req.user._id.toString()) {
    throw new ApiError(403, "You do not own this course");
  }

  const lastChapter = await Chapter.findOne({ course: courseId })
    .sort({ order: -1 });

  const nextOrder = lastChapter ? lastChapter.order + 1 : 1;

  const chapter = await Chapter.create({
    course: courseId,
    title,
    description,
    videoUrl,
    image,
    order: nextOrder
  });

  return res
    .status(201)
    .json(new ApiResponse(201, chapter, "Chapter added successfully"));
});


export const getCourseChapters = asyncHandler(async (req, res) => {
  const { courseId } = req.params;

  const chapters = await Chapter.find({ course: courseId }).sort({ order: 1 });

  return res
    .status(200)
    .json(new ApiResponse(200, chapters, "Chapters fetched successfully"));
});

import { Chapter } from "../Models/chapter.model.js";
import { Progress } from "../Models/progress.model.js";

export const calculateCompletionPercentage = async (studentId, courseId) => {
  const totalChapters = await Chapter.countDocuments({ course: courseId });
  const completedChapters = await Progress.countDocuments({
    student: studentId,
    course: courseId,
    completed: true
  });

  if (totalChapters === 0) return 0;

  return Math.round((completedChapters / totalChapters) * 100);
};

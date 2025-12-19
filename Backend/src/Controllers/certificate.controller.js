import { asyncHandler } from "../utils/asyncHandler.js";
import { ApiError } from "../utils/ApiErrors.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { Course } from "../Models/course.model.js";
import { Certificate } from "../Models/certificate.model.js";
import { calculateCompletionPercentage } from "../utils/progress.utils.js";
import { generateCertificatePDF } from "../utils/certificate.utils.js";

export const getCertificate = asyncHandler(async (req, res) => {
  const { courseId } = req.params;
  const studentId = req.user._id;

  const course = await Course.findById(courseId);
  if (!course) {
    throw new ApiError(404, "Course not found");
  }

  // 🔐 Check assignment
  if (!course.students.includes(studentId)) {
    throw new ApiError(403, "You are not enrolled in this course");
  }

  // 📊 Check completion %
  const completion = await calculateCompletionPercentage(studentId, courseId);
  if (completion < 100) {
    throw new ApiError(403, "Certificate locked until 100% completion");
  }

  // 🏆 Check existing certificate
  let certificate = await Certificate.findOne({
    student: studentId,
    course: courseId
  });

  if (!certificate) {
    const pdfPath = generateCertificatePDF({
      studentName: req.user.fullName,
      courseTitle: course.title,
      issueDate: new Date().toDateString()
    });

    certificate = await Certificate.create({
      student: studentId,
      course: courseId,
      certificateUrl: pdfPath
    });
  }

  return res.status(200).json(
    new ApiResponse(200, certificate, "Certificate generated successfully")
  );
});

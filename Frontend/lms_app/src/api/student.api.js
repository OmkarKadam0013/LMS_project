import api from "./axios";

// Assigned courses for student
export const getMyCourses = async () => {
   console.log("Priniting to check ");
  const res = await api.get("/courses/my");
  console.log("Priniting to check ", res.data.data);
  return res.data.data;
};

// Chapters of a course
export const getCourseChapters = async (courseId) => {
  const res = await api.get(`/courses/${courseId}/chapters`);
  return res.data.data;
};

// Student progress
export const getMyProgress = async () => {
  const res = await api.get("/progress/my");
  return res.data.data;
};

// Complete chapter
export const completeChapter = async (chapterId) => {
  const res = await api.post(`/progress/${chapterId}/complete`);
  return res.data;
};

// Certificate
export const getCertificate = async (courseId) => {
  const res = await api.get(`/certificates/${courseId}`);
  return res.data.data;
};
export const getAssignedCourses = async () => {
  const res = await api.get("/courses/assigned");
  return res.data.data;
};

import api from "./axios";

export const createCourse = async (data) => {
  const res = await api.post("/courses", data);
  return res.data.data;
};

export const getMyCourses = async () => {
  const res = await api.get("/courses/my");
  return res.data.data;
};

export const addChapter = async (courseId, data) => {
  const res = await api.post(`/courses/${courseId}/chapters`, data);
  return res.data.data;
};

export const getCourseChapters = async (courseId) => {
  const res = await api.get(`/courses/${courseId}/chapters`);
  return res.data.data;
};

export const assignStudents = async (courseId, studentIds) => {
  const res = await api.post(`/courses/${courseId}/assign`, { studentIds });
  return res.data.data;
};

export const getCourseProgress = async (courseId) => {
  const res = await api.get(`/mentor/courses/${courseId}/progress`);
  return res.data.data;
};

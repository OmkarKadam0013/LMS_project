import api from "./axios";

// Get all users
export const getAllUsers = async () => {
  const res = await api.get("/users");
  return res.data.data;
};

// Approve mentor
export const approveMentor = async (userId) => {
  const res = await api.put(`/users/${userId}/approve-mentor`);
  return res.data.data;
};

// Delete user
export const deleteUser = async (userId) => {
  await api.delete(`/users/${userId}`);
};

// Platform analytics (basic)
export const getAnalytics = async () => {
  const res = await api.get("/admin/analytics");
  return res.data.data;
};

export const createMentor = async (data) => {
  const res = await api.post("/admin/create-mentor", data);
  return res.data.data;
};

import api from "./api";

export const authService = {
  register: (data) => api.post("/auth/register", data).then((res) => res.data),
  login: (data) => api.post("/auth/login", data).then((res) => res.data),
  getMe: () => api.get("/auth/me").then((res) => res.data),
  updateMe: (data) => api.put("/auth/me", data).then((res) => res.data),
  forgotPassword: (email) => api.post("/auth/forgot-password", { email }).then((res) => res.data),
  resetPassword: (token, password) =>
    api.post(`/auth/reset-password/${token}`, { password }).then((res) => res.data),
  getFavorites: () => api.get("/auth/favorites").then((res) => res.data),
  addSavedSearch: (data) => api.post("/auth/saved-searches", data).then((res) => res.data),
  deleteSavedSearch: (searchId) =>
    api.delete(`/auth/saved-searches/${searchId}`).then((res) => res.data),
};

export const propertyService = {
  getAll: (params) => api.get("/properties", { params }).then((res) => res.data),
  getFeatured: () => api.get("/properties/featured").then((res) => res.data),
  getById: (id) => api.get(`/properties/${id}`).then((res) => res.data),
  create: (data) => api.post("/properties", data).then((res) => res.data),
  update: (id, data) => api.put(`/properties/${id}`, data).then((res) => res.data),
  remove: (id) => api.delete(`/properties/${id}`).then((res) => res.data),
  addReview: (id, data) => api.post(`/properties/${id}/reviews`, data).then((res) => res.data),
  toggleFavorite: (id) => api.post(`/properties/${id}/favorite`).then((res) => res.data),
};

export const aiService = {
  recommend: (message) => api.post("/ai/recommend", { message }).then((res) => res.data),
};

export const adminService = {
  getStats: () => api.get("/admin/stats").then((res) => res.data),
  getUsers: () => api.get("/admin/users").then((res) => res.data),
  updateUserRole: (id, role) => api.put(`/admin/users/${id}/role`, { role }).then((res) => res.data),
  deleteUser: (id) => api.delete(`/admin/users/${id}`).then((res) => res.data),
};

import api from "./config";

// Get all articles
export const getArticles = (params = {}) => {
  return api.get("/articles/", { params });
};

// Get a single article
export const getArticleById = (id) => {
  return api.get(`/articles/${id}/`);
};

// Get all blogs
export const getBlogs = (params = {}) => {
  return api.get("/blogs/", { params });
};

// Get all reports
export const getReports = (params = {}) => {
  return api.get("/reports/", { params });
};

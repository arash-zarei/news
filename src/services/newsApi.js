import api from "./config";

// Get all articles
export const getArticles = (params = {}, signal) => {
  return api.get("/articles/", {
    params,
    signal,
  });
};

// Get a single article
export const getArticleById = (id, signal) => {
  return api.get(`/articles/${id}/`, {
    signal,
  });
};

// Get all blogs
export const getBlogs = (params = {}, signal) => {
  return api.get("/blogs/", {
    params,
    signal,
  });
};

// Get a single blog
export const getBlogById = (id, signal) => {
  return api.get(`/blogs/${id}/`, {
    signal,
  });
};

// Get all reports
export const getReports = (params = {}, signal) => {
  return api.get("/reports/", {
    params,
    signal,
  });
};

// Get a single report
export const getReportById = (id, signal) => {
  return api.get(`/reports/${id}/`, {
    signal,
  });
};

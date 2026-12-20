import api from "./config";

// Get latest news
export const getArticles = (params = {}) => {
  return api.get("/articles", { params });
};

// Search news
export const searchArticles = (query, params = {}) => {
  return api.get("/search", {
    params: {
      q: query,
      ...params,
    },
  });
};

// Get news categories
export const getCategories = () => {
  return api.get("/categories");
};

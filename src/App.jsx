import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage/HomePage";
import Layout from "./components/Layout/Layout";
import ArticlesPage from "./pages/ArticlesPage/ArticlesPage";
import BlogsPage from "./pages/BlogsPage/BlogsPage";
import ReportsPage from "./pages/ReportsPage/ReportsPage";
import SearchPage from "./pages/SearchPage/SearchPage";
import ArticleDetailsPage from "./pages/ArticleDetailsPage/ArticleDetailsPage";
import BlogDetailsPage from "./pages/BlogDetailsPage/BlogDetailsPage";
import ReportDetailsPage from "./pages/ReportDetailsPage/ReportDetailsPage";

function App() {
  return (
    <Layout>
      <Routes>
        <Route index element={<HomePage />} />
        <Route path="/articles" element={<ArticlesPage />} />
        <Route path="/articles/:id" element={<ArticleDetailsPage />} />
        <Route path="/blogs" element={<BlogsPage />} />
        <Route path="/blogs/:id" element={<BlogDetailsPage />} />
        <Route path="/reports" element={<ReportsPage />} />
        <Route path="/reports/:id" element={<ReportDetailsPage />} />
        <Route path="/search" element={<SearchPage />} />
      </Routes>
    </Layout>
  );
}

export default App;

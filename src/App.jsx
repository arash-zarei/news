import { Route, Routes } from "react-router-dom";
import HomePage from "./pages/HomePage/HomePage";
import Layout from "./components/Layout/Layout";
import ArticlesPage from "./pages/ArticlesPage/ArticlesPage";
import BlogsPage from "./pages/BlogsPage/BlogsPage";
import ReportsPage from "./pages/ReportsPage/ReportsPage";

function App() {
  return (
    <Layout>
      <Routes>
        <Route index element={<HomePage />} />
        <Route path="/articles" element={<ArticlesPage />} />
        <Route path="/blogs" element={<BlogsPage />} />
        <Route path="/reports" element={<ReportsPage />} />
      </Routes>
    </Layout>
  );
}

export default App;

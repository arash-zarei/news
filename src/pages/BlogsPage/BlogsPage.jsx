import { useEffect, useState } from "react";
// Components
import BlogsHeader from "../../components/Blogs/BlogsHeader/BlogsHeader";
import BlogsToolbar from "../../components/Blogs/BlogsToolbar/BlogsToolbar";
import BlogsGrid from "../../components/Blogs/BlogsGrid/BlogsGrid";
// Skeleton
import BlogsSkeleton from "../../components/Blogs/BlogsSkeleton/BlogsSkeleton";
// Shared Components
import Error from "../../components/shared/Error/Error";
import Empty from "../../components/shared/Empty/Empty";
import Pagination from "../../components/shared/Pagination/Pagination";
// API
import { getBlogs } from "../../services/newsApi";

function BlogsPage() {
  const [blogs, setBlogs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Filters
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [ordering, setOrdering] = useState("-published_at");

  const pageSize = 12;

  // Debounce Search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  // Fetch Blogs
  useEffect(() => {
    const fetchBlogs = async () => {
      setIsLoading(true);
      setError("");

      try {
        const params = {
          limit: pageSize,
          offset: (currentPage - 1) * pageSize,
          ordering,
        };

        if (debouncedSearch.trim()) {
          params.search = debouncedSearch.trim();
        }

        const res = await getBlogs(params);

        setBlogs(res.data.results || []);

        const totalCount = res.data.count || 0;

        setTotalPages(Math.max(1, Math.ceil(totalCount / pageSize)));
      } catch (error) {
        setBlogs([]);

        setError(error.message || "Failed to load blogs. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchBlogs();
  }, [currentPage, debouncedSearch, ordering]);

  // Search Handler
  const searchHandler = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  // Sorting Handler
  const orderingHandler = (value) => {
    setOrdering(value);
    setCurrentPage(1);
  };

  return (
    <>
      <BlogsHeader />

      <BlogsToolbar
        search={search}
        onSearch={searchHandler}
        ordering={ordering}
        onOrderingChange={orderingHandler}
      />
      {isLoading ? (
        <BlogsSkeleton />
      ) : error ? (
        <Error message={error} />
      ) : blogs.length > 0 ? (
        <>
          <BlogsGrid data={blogs} />

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            caption="EXPLORE THE ARCHIVE"
          />
        </>
      ) : (
        <Empty message="No blogs found. Try changing your search." />
      )}
    </>
  );
}

export default BlogsPage;

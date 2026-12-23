import { useEffect, useState } from "react";
// Components
import BlogsToolbar from "../../components/Blogs/BlogsToolbar/BlogsToolbar";
import BlogCard from "../../components/Blogs/BlogCard/BlogCard";
// Shared Components
import Error from "../../components/shared/Error/Error";
import Empty from "../../components/shared/Empty/Empty";
import Pagination from "../../components/shared/Pagination/Pagination";
import ArchiveHeader from "../../components/shared/ArchiveHeader/ArchiveHeader";
import ContentGrid from "../../components/shared/ContentGrid/ContentGrid";
import ContentGridSkeleton from "../../components/shared/ContentGridSkeleton/ContentGridSkeleton";
// API
import { getBlogs } from "../../services/newsApi";
import { FiFeather } from "react-icons/fi";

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
      <ArchiveHeader
        number="02"
        category="THE JOURNAL"
        eyebrow="STORIES BEYOND THE HEADLINES"
        title={
          <>
            Space<span> Journal.</span>
          </>
        }
        description="Discover deeper perspectives, expert insights, and fascinating stories exploring the science, technology, and people shaping humanity's future in space."
        features={["IN-DEPTH STORIES", "EXPERT PERSPECTIVES"]}
        sideLabel={["BEYOND", "THE", "HEADLINES"]}
        bottomLabel="KNOW MORE. EXPLORE FURTHER."
        scrollLabel="EXPLORE STORIES"
        icon={FiFeather}
      />
      <BlogsToolbar
        search={search}
        onSearch={searchHandler}
        ordering={ordering}
        onOrderingChange={orderingHandler}
      />
      {isLoading ? (
        <ContentGridSkeleton count={12} />
      ) : error ? (
        <Error message={error} />
      ) : blogs.length > 0 ? (
        <>
          <ContentGrid
            data={blogs}
            title="Latest Stories"
            eyebrow="THE ORBIT JOURNAL"
            countLabel="STORIES"
            singularCountLabel="STORY"
            renderItem={(blog) => <BlogCard key={blog.id} blog={blog} />}
          />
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

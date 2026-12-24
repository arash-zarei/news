import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
// Components
import BlogDetailsSkeleton from "../../components/BlogDetails/BlogDetailsSkeleton/BlogDetailsSkeleton";
import BlogDetails from "../../components/BlogDetails/BlogDetails";
// Shared Components
import Error from "../../components/shared/Error/Error";
import Empty from "../../components/shared/Empty/Empty";
// API
import { getBlogById } from "../../services/newsApi";

function BlogDetailsPage() {
  const { id } = useParams();

  const [blog, setBlog] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchBlog = async () => {
      setIsLoading(true);
      setError("");
      setBlog(null);

      try {
        const res = await getBlogById(id, controller.signal);

        setBlog(res.data);
      } catch (error) {
        if (controller.signal.aborted) return;

        setError(error.message || "Failed to load blog. Please try again.");
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    fetchBlog();

    return () => {
      controller.abort();
    };
  }, [id]);

  if (isLoading) {
    return <BlogDetailsSkeleton />;
  }

  if (error) {
    return <Error message={error} />;
  }

  if (!blog) {
    return <Empty message="Blog not found." />;
  }

  return <BlogDetails blog={blog} />;
}

export default BlogDetailsPage;

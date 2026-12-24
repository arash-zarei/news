import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

// API
import { getBlogById } from "../../services/newsApi";

// Components
import ContentDetails from "../../components/shared/ContentDetails/ContentDetails";
import ContentDetailsSkeleton from "../../components/shared/ContentDetailsSkeleton/ContentDetailsSkeleton";
import Error from "../../components/shared/Error/Error";
import Empty from "../../components/shared/Empty/Empty";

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

      try {
        const res = await getBlogById(id, controller.signal);
        setBlog(res.data);
      } catch (error) {
        if (controller.signal.aborted) return;
        setError(error.message || "Failed to load blog.");
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    };

    fetchBlog();

    return () => controller.abort();
  }, [id]);

  if (isLoading) return <ContentDetailsSkeleton type="blog" />;
  if (error) return <Error message={error} />;
  if (!blog) return <Empty message="Blog not found." />;

  return <ContentDetails data={blog} type="blog" />;
}

export default BlogDetailsPage;

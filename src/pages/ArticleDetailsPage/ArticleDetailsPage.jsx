import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

// API
import { getArticleById } from "../../services/newsApi";

// Components
import ContentDetails from "../../components/shared/ContentDetails/ContentDetails";
import ContentDetailsSkeleton from "../../components/shared/ContentDetailsSkeleton/ContentDetailsSkeleton";
import Error from "../../components/shared/Error/Error";
import Empty from "../../components/shared/Empty/Empty";

function ArticleDetailsPage() {
  const { id } = useParams();

  const [article, setArticle] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchArticle = async () => {
      setIsLoading(true);
      setError("");

      try {
        const res = await getArticleById(id, controller.signal);
        setArticle(res.data);
      } catch (error) {
        if (controller.signal.aborted) return;
        setError(error.message || "Failed to load article.");
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    };

    fetchArticle();

    return () => controller.abort();
  }, [id]);

  if (isLoading) return <ContentDetailsSkeleton type="article" />;
  if (error) return <Error message={error} />;
  if (!article) return <Empty message="Article not found." />;

  return <ContentDetails data={article} type="article" />;
}

export default ArticleDetailsPage;

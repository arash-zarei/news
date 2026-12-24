import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
// API
import { getArticleById } from "../../services/newsApi";
// Shared Components
import Error from "../../components/shared/Error/Error";
import Empty from "../../components/shared/Empty/Empty";
import ArticleDetailsSkeleton from "../../components/ArticleDetails/ArticleDetailsSkeleton/ArticleDetailsSkeleton";
import ArticleDetails from "../../components/ArticleDetails/ArticleDetails";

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
      setArticle(null);

      try {
        const res = await getArticleById(id, controller.signal);

        setArticle(res.data);
      } catch (error) {
        if (controller.signal.aborted) return;

        setError(error.message || "Failed to load article. Please try again.");
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    fetchArticle();

    return () => {
      controller.abort();
    };
  }, [id]);

  if (isLoading) return <ArticleDetailsSkeleton />;

  if (error) return <Error message={error} />;

  if (!article) {
    return <Empty message="Article not found." />;
  }

  return <ArticleDetails article={article} />;
}

export default ArticleDetailsPage;

import { useEffect, useState } from "react";

// Components
import ArticlesHeader from "../../components/Articles/ArticlesHeader/ArticlesHeader";
import ArticlesToolbar from "../../components/Articles/ArticlesToolbar/ArticlesToolbar";
import ArticlesGrid from "../../components/Articles/ArticlesGrid/ArticlesGrid";
import ArticlesPagination from "../../components/Articles/ArticlesPagination/ArticlesPagination";

// Skeleton
import ArticlesSkeleton from "../../components/Articles/ArticlesSkeleton/ArticlesSkeleton";

// Shared Components
import Error from "../../components/shared/Error/Error";
import Empty from "../../components/shared/Empty/Empty";

// API
import { getArticles } from "../../services/newsApi";

function ArticlesPage() {
  const [articles, setArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Filters
  const [search, setSearch] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [selectedSource, setSelectedSource] = useState("all");
  const [ordering, setOrdering] = useState("-published_at");

  const pageSize = 12;

  // Debounce Search
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(search);
    }, 500);

    return () => clearTimeout(timer);
  }, [search]);

  // Fetch Articles
  useEffect(() => {
    const fetchArticles = async () => {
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

        if (selectedSource !== "all") {
          params.news_site = selectedSource;
        }

        const res = await getArticles(params);

        setArticles(res.data.results || []);

        const totalCount = res.data.count || 0;

        setTotalPages(Math.max(1, Math.ceil(totalCount / pageSize)));
      } catch (error) {
        setArticles([]);
        setError(error.message || "Failed to load articles. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchArticles();
  }, [currentPage, debouncedSearch, selectedSource, ordering]);

  // Search Handler
  const searchHandler = (value) => {
    setSearch(value);
    setCurrentPage(1);
  };

  // Source Handler
  const sourceHandler = (value) => {
    setSelectedSource(value);
    setCurrentPage(1);
  };

  // Sorting Handler
  const orderingHandler = (value) => {
    setOrdering(value);
    setCurrentPage(1);
  };

  return (
    <div>
      <ArticlesHeader />

      <ArticlesToolbar
        search={search}
        onSearch={searchHandler}
        selectedSource={selectedSource}
        onSourceChange={sourceHandler}
        ordering={ordering}
        onOrderingChange={orderingHandler}
      />

      {isLoading ? (
        <ArticlesSkeleton />
      ) : error ? (
        <Error message={error} />
      ) : articles.length > 0 ? (
        <>
          <ArticlesGrid data={articles} />

          <ArticlesPagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      ) : (
        <Empty message="No articles found. Try changing your search or filters." />
      )}
    </div>
  );
}

export default ArticlesPage;

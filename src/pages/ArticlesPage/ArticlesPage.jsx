import { useEffect, useRef, useState } from "react";

// Components
import ArticleCard from "../../components/Articles/ArticleCard/ArticleCard";

// Shared Components
import Error from "../../components/shared/Error/Error";
import Empty from "../../components/shared/Empty/Empty";
import Pagination from "../../components/shared/Pagination/Pagination";
import ArchiveHeader from "../../components/shared/ArchiveHeader/ArchiveHeader";
import ContentGrid from "../../components/shared/ContentGrid/ContentGrid";
import ContentGridSkeleton from "../../components/shared/ContentGridSkeleton/ContentGridSkeleton";
import ArchiveToolbar from "../../components/shared/ArchiveToolbar/ArchiveToolbar";

// API
import { getArticles } from "../../services/newsApi";
import { FiRadio } from "react-icons/fi";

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

  const controllerRef = useRef(null);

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
    const controller = new AbortController();

    controllerRef.current = controller;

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

        const res = await getArticles(params, controller.signal);

        setArticles(res.data.results || []);

        const totalCount = res.data.count || 0;

        setTotalPages(Math.max(1, Math.ceil(totalCount / pageSize)));
      } catch (error) {
        if (controller.signal.aborted) return;

        setArticles([]);
        setError(error.message || "Failed to load articles. Please try again.");
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    fetchArticles();

    return () => {
      controller.abort();
    };
  }, [currentPage, debouncedSearch, selectedSource, ordering]);

  // Abort Current Request
  const abortCurrentRequest = () => {
    controllerRef.current?.abort();
  };

  // Search Handler
  const searchHandler = (value) => {
    abortCurrentRequest();
    setSearch(value);
    setCurrentPage(1);
  };

  // Source Handler
  const sourceHandler = (value) => {
    abortCurrentRequest();
    setSelectedSource(value);
    setCurrentPage(1);
  };

  // Sorting Handler
  const orderingHandler = (value) => {
    abortCurrentRequest();
    setOrdering(value);
    setCurrentPage(1);
  };

  // Pagination Handler
  const pageHandler = (page) => {
    abortCurrentRequest();
    setCurrentPage(page);
  };

  return (
    <>
      <ArchiveHeader
        number="01"
        category="THE ARCHIVE"
        eyebrow="EXPLORE THE UNIVERSE"
        title={
          <>
            Space<span> Articles.</span>
          </>
        }
        description="Your destination for the latest discoveries, groundbreaking missions, scientific breakthroughs, and stories beyond Earth."
        features={["LATEST NEWS", "SPACE DISCOVERIES"]}
        sideLabel={["KNOWLEDGE", "BEYOND", "EARTH"]}
        bottomLabel="DISCOVER WHAT'S HAPPENING IN SPACE"
        scrollLabel="EXPLORE ARTICLES"
        icon={FiRadio}
      />
      <ArchiveToolbar
        search={search}
        onSearch={searchHandler}
        ordering={ordering}
        onOrderingChange={orderingHandler}
        showSourceFilter
        selectedSource={selectedSource}
        onSourceChange={sourceHandler}
      />
      {isLoading ? (
        <ContentGridSkeleton count={12} />
      ) : error ? (
        <Error message={error} />
      ) : articles.length > 0 ? (
        <>
          <ContentGrid
            data={articles}
            title="Latest Articles"
            eyebrow="THE SPACE JOURNAL"
            countLabel="ARTICLES"
            singularCountLabel="ARTICLE"
            renderItem={(article) => (
              <ArticleCard key={article.id} article={article} />
            )}
          />
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={pageHandler}
          />
        </>
      ) : (
        <Empty message="No articles found. Try changing your search or filters." />
      )}
    </>
  );
}

export default ArticlesPage;

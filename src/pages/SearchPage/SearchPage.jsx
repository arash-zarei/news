import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { FiSearch } from "react-icons/fi";

// Components
import ArchiveHeader from "../../components/shared/ArchiveHeader/ArchiveHeader";
import ContentGrid from "../../components/shared/ContentGrid/ContentGrid";
import ArticleCard from "../../components/Articles/ArticleCard/ArticleCard";
import Pagination from "../../components/shared/Pagination/Pagination";

// Skeleton
import ContentGridSkeleton from "../../components/shared/ContentGridSkeleton/ContentGridSkeleton";

// Shared Components
import Error from "../../components/shared/Error/Error";
import Empty from "../../components/shared/Empty/Empty";

// API
import { getArticles } from "../../services/newsApi";

function SearchPage() {
  const [searchParams] = useSearchParams();

  const query = searchParams.get("q")?.trim() || "";

  const [articles, setArticles] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  const pageSize = 12;

  // Reset Page When Search Query Changes
  useEffect(() => {
    setCurrentPage(1);
  }, [query]);

  // Fetch Search Results
  useEffect(() => {
    const fetchArticles = async () => {
      if (!query) {
        setArticles([]);
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      setError("");

      try {
        const params = {
          search: query,
          limit: pageSize,
          offset: (currentPage - 1) * pageSize,
          ordering: "-published_at",
        };

        const res = await getArticles(params);

        setArticles(res.data.results || []);

        const totalCount = res.data.count || 0;

        setTotalPages(Math.max(1, Math.ceil(totalCount / pageSize)));
      } catch (error) {
        setArticles([]);
        setError(
          error.message || "Failed to search articles. Please try again.",
        );
      } finally {
        setIsLoading(false);
      }
    };

    fetchArticles();
  }, [query, currentPage]);

  return (
    <div>
      <ArchiveHeader
        number="04"
        category="SEARCH"
        eyebrow="EXPLORE THE UNIVERSE"
        title={
          <>
            Search<span> Results.</span>
          </>
        }
        description={
          query
            ? `Discover articles, missions, and stories related to "${query}".`
            : "Search through the latest space discoveries, missions, and stories."
        }
        features={["SPACE NEWS", "MISSION DISCOVERIES"]}
        sideLabel={["SEARCH", "EXPLORE", "DISCOVER"]}
        bottomLabel="FIND THE STORIES THAT MATTER TO YOU"
        scrollLabel="EXPLORE RESULTS"
        icon={FiSearch}
      />

      {isLoading ? (
        <ContentGridSkeleton count={pageSize} />
      ) : error ? (
        <Error message={error} />
      ) : articles.length > 0 ? (
        <>
          <ContentGrid
            data={articles}
            title="Search Results"
            eyebrow={`RESULTS FOR "${query}"`}
            countLabel="ARTICLES"
            singularCountLabel="ARTICLE"
            renderItem={(article) => (
              <ArticleCard key={article.id} article={article} />
            )}
          />

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            caption="EXPLORE SEARCH RESULTS"
          />
        </>
      ) : (
        <Empty
          message={
            query
              ? `No articles found for "${query}". Try another search term.`
              : "Enter a search term to explore space news and discoveries."
          }
        />
      )}
    </div>
  );
}

export default SearchPage;

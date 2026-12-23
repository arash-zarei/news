import { useEffect, useState } from "react";
// Components
import ReportsHeader from "../../components/Reports/ReportsHeader/ReportsHeader";
import ReportsToolbar from "../../components/Reports/ReportsToolbar/ReportsToolbar";
import ReportsGrid from "../../components/Reports/ReportsGrid/ReportsGrid";
// Shared Components
import Pagination from "../../components/shared/Pagination/Pagination";
import Error from "../../components/shared/Error/Error";
import Empty from "../../components/shared/Empty/Empty";
// Skeleton
import ReportsSkeleton from "../../components/Reports/ReportsSkeleton/ReportsSkeleton";
// API
import { getReports } from "../../services/newsApi";

function ReportsPage() {
  const [reports, setReports] = useState([]);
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

  // Fetch Reports
  useEffect(() => {
    const fetchReports = async () => {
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

        const res = await getReports(params);

        setReports(res.data.results || []);

        const totalCount = res.data.count || 0;

        setTotalPages(Math.max(1, Math.ceil(totalCount / pageSize)));
      } catch (error) {
        setReports([]);

        setError(error.message || "Failed to load reports. Please try again.");
      } finally {
        setIsLoading(false);
      }
    };

    fetchReports();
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
      <ReportsHeader />
      <ReportsToolbar
        search={search}
        onSearch={searchHandler}
        ordering={ordering}
        onOrderingChange={orderingHandler}
      />
      {isLoading ? (
        <ReportsSkeleton />
      ) : error ? (
        <Error message={error} />
      ) : reports.length > 0 ? (
        <>
          <ReportsGrid data={reports} />
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
            caption="EXPLORE THE REPORTS"
          />
        </>
      ) : (
        <Empty message="No reports found. Try changing your search." />
      )}
    </>
  );
}

export default ReportsPage;

import { useEffect, useRef, useState } from "react";

// Components
import ReportsToolbar from "../../components/Reports/ReportsToolbar/ReportsToolbar";
import ReportCard from "../../components/Reports/ReportCard/ReportCard";

// Shared Components
import Pagination from "../../components/shared/Pagination/Pagination";
import Error from "../../components/shared/Error/Error";
import Empty from "../../components/shared/Empty/Empty";
import ArchiveHeader from "../../components/shared/ArchiveHeader/ArchiveHeader";
import ContentGrid from "../../components/shared/ContentGrid/ContentGrid";
import ContentGridSkeleton from "../../components/shared/ContentGridSkeleton/ContentGridSkeleton";

// API
import { getReports } from "../../services/newsApi";
import { FiFileText } from "react-icons/fi";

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

  const controllerRef = useRef(null);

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
    const controller = new AbortController();

    controllerRef.current = controller;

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

        const res = await getReports(params, controller.signal);

        setReports(res.data.results || []);

        const totalCount = res.data.count || 0;

        setTotalPages(Math.max(1, Math.ceil(totalCount / pageSize)));
      } catch (error) {
        if (controller.signal.aborted) return;

        setReports([]);
        setError(error.message || "Failed to load reports. Please try again.");
      } finally {
        if (!controller.signal.aborted) {
          setIsLoading(false);
        }
      }
    };

    fetchReports();

    return () => {
      controller.abort();
    };
  }, [currentPage, debouncedSearch, ordering]);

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
        number="03"
        category="THE REPORTS"
        eyebrow="DOCUMENTED SPACE EXPLORATION"
        title={
          <>
            Space<span> Reports.</span>
          </>
        }
        description="Explore detailed mission reports, scientific findings, official updates, and documented developments from humanity's journey beyond Earth."
        features={["MISSION UPDATES", "SPACE RESEARCH"]}
        sideLabel={["FACTS", "DATA", "DISCOVERY"]}
        bottomLabel="EXPLORE THE FACTS BEHIND SPACE EXPLORATION"
        scrollLabel="EXPLORE REPORTS"
        icon={FiFileText}
      />
      <ReportsToolbar
        search={search}
        onSearch={searchHandler}
        ordering={ordering}
        onOrderingChange={orderingHandler}
      />
      {isLoading ? (
        <ContentGridSkeleton count={12} />
      ) : error ? (
        <Error message={error} />
      ) : reports.length > 0 ? (
        <>
          <ContentGrid
            data={reports}
            title="Latest Reports"
            eyebrow="THE ORBIT ARCHIVE"
            countLabel="REPORTS"
            singularCountLabel="REPORT"
            renderItem={(report) => (
              <ReportCard key={report.id} report={report} />
            )}
          />
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={pageHandler}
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

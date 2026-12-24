import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

// API
import { getReportById } from "../../services/newsApi";

// Components
import ContentDetails from "../../components/shared/ContentDetails/ContentDetails";
import ContentDetailsSkeleton from "../../components/shared/ContentDetailsSkeleton/ContentDetailsSkeleton";
import Error from "../../components/shared/Error/Error";
import Empty from "../../components/shared/Empty/Empty";

function ReportDetailsPage() {
  const { id } = useParams();

  const [report, setReport] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    const fetchReport = async () => {
      setIsLoading(true);
      setError("");

      try {
        const res = await getReportById(id, controller.signal);
        setReport(res.data);
      } catch (error) {
        if (controller.signal.aborted) return;
        setError(error.message || "Failed to load report.");
      } finally {
        if (!controller.signal.aborted) setIsLoading(false);
      }
    };

    fetchReport();

    return () => controller.abort();
  }, [id]);

  if (isLoading) return <ContentDetailsSkeleton type="report" />;
  if (error) return <Error message={error} />;
  if (!report) return <Empty message="Report not found." />;

  return <ContentDetails data={report} type="report" />;
}

export default ReportDetailsPage;

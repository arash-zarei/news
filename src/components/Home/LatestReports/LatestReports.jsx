import { FiArrowRight } from "react-icons/fi";
import { Link } from "react-router-dom";

import ReportCard from "./ReportCard/ReportCard";
import styles from "./LatestReports.module.css";

function LatestReports({ data = [] }) {
  if (!data.length) return null;

  return (
    <section className={styles["latest-reports"]}>
      <div className={styles["section-header"]}>
        <div className={styles["section-heading"]}>
          <span className={styles["section-eyebrow"]}>
            IN-DEPTH SPACE COVERAGE
          </span>
          <h2 className={styles["section-title"]}>Latest Reports</h2>
          <p className={styles["section-description"]}>
            Explore official mission reports, agency updates, and in-depth
            coverage from across the space industry.
          </p>
        </div>
        <Link to="/reports" className={styles["view-all"]}>
          View All Reports
          <FiArrowRight />
        </Link>
      </div>
      <div className={styles["reports-grid"]}>
        {data.slice(0, 3).map((report) => (
          <ReportCard key={report.id} report={report} />
        ))}
      </div>
      <div className={styles["section-footer"]}>
        <span className={styles["footer-line"]} />
        <span>OFFICIAL SPACEFLIGHT REPORTS</span>
        <span className={styles["footer-line"]} />
      </div>
    </section>
  );
}

export default LatestReports;

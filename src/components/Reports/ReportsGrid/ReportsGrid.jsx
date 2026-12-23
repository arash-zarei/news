import ReportCard from "../ReportCard/ReportCard";
import styles from "./ReportsGrid.module.css";

function ReportsGrid({ data = [] }) {
  if (!data.length) return null;

  return (
    <section className={styles["reports-grid-section"]}>
      <div className={styles["grid-header"]}>
        <div className={styles["grid-heading"]}>
          <span className={styles["grid-eyebrow"]}>THE ORBIT ARCHIVE</span>
          <h2 className={styles["grid-title"]}>Latest Reports</h2>
        </div>
        <span className={styles["reports-count"]}>
          {data.length} {data.length === 1 ? "REPORT" : "REPORTS"}
        </span>
      </div>
      <div className={styles["reports-grid"]}>
        {data.map((report) => (
          <ReportCard key={report.id} report={report} />
        ))}
      </div>
    </section>
  );
}

export default ReportsGrid;

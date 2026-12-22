import styles from "./LatestReportsSkeleton.module.css";

function LatestReportsSkeleton() {
  return (
    <section className={styles["latest-reports-skeleton"]}>
      <div className={styles["section-header"]}>
        <div className={styles["section-heading"]}>
          <div className={`${styles["skeleton"]} ${styles["eyebrow"]}`} />
          <div className={`${styles["skeleton"]} ${styles["section-title"]}`} />
          <div className={styles["description-wrapper"]}>
            <div className={`${styles["skeleton"]} ${styles["description"]}`} />
            <div
              className={`${styles["skeleton"]} ${styles["description-short"]}`}
            />
          </div>
        </div>
        <div className={`${styles["skeleton"]} ${styles["view-all"]}`} />
      </div>
      <div className={styles["reports-grid"]}>
        {Array.from({ length: 3 }).map((_, index) => (
          <article className={styles["report-card"]} key={index}>
            <div className={styles["image-wrapper"]}>
              <div
                className={`${styles["skeleton"]} ${styles["report-image"]}`}
              />
              <div
                className={`${styles["skeleton"]} ${styles["report-badge"]}`}
              />
              <div
                className={`${styles["skeleton"]} ${styles["image-arrow"]}`}
              />
            </div>
            <div className={styles["card-content"]}>
              <div className={styles["card-meta"]}>
                <div
                  className={`${styles["skeleton"]} ${styles["report-source"]}`}
                />
                <div
                  className={`${styles["skeleton"]} ${styles["report-date"]}`}
                />
              </div>
              <div className={styles["title-wrapper"]}>
                <div
                  className={`${styles["skeleton"]} ${styles["report-title"]}`}
                />
                <div
                  className={`${styles["skeleton"]} ${styles["report-title-short"]}`}
                />
              </div>
              <div className={styles["summary-wrapper"]}>
                <div
                  className={`${styles["skeleton"]} ${styles["report-summary"]}`}
                />
                <div
                  className={`${styles["skeleton"]} ${styles["report-summary"]}`}
                />
                <div
                  className={`${styles["skeleton"]} ${styles["report-summary-short"]}`}
                />
              </div>
              <div
                className={`${styles["skeleton"]} ${styles["report-authors"]}`}
              />
              <div
                className={`${styles["skeleton"]} ${styles["read-report"]}`}
              />
            </div>
          </article>
        ))}
      </div>
      <div className={styles["section-footer"]}>
        <div className={`${styles["skeleton"]} ${styles["footer-line"]}`} />
        <div className={`${styles["skeleton"]} ${styles["footer-text"]}`} />
        <div className={`${styles["skeleton"]} ${styles["footer-line"]}`} />
      </div>
    </section>
  );
}

export default LatestReportsSkeleton;

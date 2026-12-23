import styles from "./ReportsSkeleton.module.css";

function ReportsSkeleton() {
  return (
    <section className={styles["reports-skeleton-section"]}>
      <div className={styles["grid-header"]}>
        <div className={styles["grid-heading"]}>
          <div className={`${styles["skeleton"]} ${styles["eyebrow"]}`} />
          <div className={`${styles["skeleton"]} ${styles["title"]}`} />
        </div>
        <div className={`${styles["skeleton"]} ${styles["count"]}`} />
      </div>
      <div className={styles["reports-grid"]}>
        {Array.from({ length: 12 }).map((_, index) => (
          <div className={styles["skeleton-card"]} key={index}>
            <div className={`${styles["skeleton"]} ${styles["image"]}`} />
            <div className={styles["card-content"]}>
              <div className={styles["card-meta"]}>
                <div className={`${styles["skeleton"]} ${styles["source"]}`} />
                <div className={`${styles["skeleton"]} ${styles["date"]}`} />
              </div>
              <div
                className={`${styles["skeleton"]} ${styles["card-title"]}`}
              />
              <div
                className={`${styles["skeleton"]} ${styles["card-title-short"]}`}
              />
              <div className={styles["summary"]}>
                <div
                  className={`${styles["skeleton"]} ${styles["summary-line"]}`}
                />
                <div
                  className={`${styles["skeleton"]} ${styles["summary-line"]}`}
                />
                <div
                  className={`${styles["skeleton"]} ${styles["summary-line-short"]}`}
                />
              </div>
              <div className={styles["authors"]}>
                <div
                  className={`${styles["skeleton"]} ${styles["author-icon"]}`}
                />
                <div
                  className={`${styles["skeleton"]} ${styles["author-name"]}`}
                />
              </div>
              <div className={styles["card-footer"]}>
                <div
                  className={`${styles["skeleton"]} ${styles["footer-label"]}`}
                />
                <div
                  className={`${styles["skeleton"]} ${styles["footer-link"]}`}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default ReportsSkeleton;

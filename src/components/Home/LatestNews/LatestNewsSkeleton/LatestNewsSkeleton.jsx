import styles from "./LatestNewsSkeleton.module.css";

function LatestNewsSkeleton() {
  return (
    <section className={styles["latest-news-skeleton"]}>
      <div className={styles["section-header"]}>
        <div className={styles["section-heading"]}>
          <div className={`${styles["skeleton"]} ${styles["eyebrow"]}`} />
          <div className={`${styles["skeleton"]} ${styles["section-title"]}`} />
          <div className={`${styles["skeleton"]} ${styles["description"]}`} />
        </div>
        <div className={`${styles["skeleton"]} ${styles["view-all"]}`} />
      </div>
      <div className={styles["news-grid"]}>
        {Array.from({ length: 6 }).map((_, index) => (
          <article className={styles["news-card"]} key={index}>
            <div className={`${styles["skeleton"]} ${styles["news-image"]}`} />
            <div className={styles["card-content"]}>
              <div className={styles["card-meta"]}>
                <div
                  className={`${styles["skeleton"]} ${styles["news-source"]}`}
                />
                <div
                  className={`${styles["skeleton"]} ${styles["news-date"]}`}
                />
              </div>
              <div className={styles["news-title"]}>
                <div
                  className={`${styles["skeleton"]} ${styles["title-line"]}`}
                />
                <div
                  className={`${styles["skeleton"]} ${styles["title-line-short"]}`}
                />
              </div>
              <div className={styles["news-summary"]}>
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
              <div
                className={`${styles["skeleton"]} ${styles["read-story"]}`}
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default LatestNewsSkeleton;

import styles from "./ArticlesSkeleton.module.css";

function ArticlesSkeleton() {
  return (
    <section className={styles["articles-skeleton"]}>
      <div className={styles["grid-header"]}>
        <div className={styles["grid-heading"]}>
          <div className={`${styles["skeleton"]} ${styles["eyebrow"]}`} />
          <div className={`${styles["skeleton"]} ${styles["section-title"]}`} />
        </div>
        <div className={`${styles["skeleton"]} ${styles["articles-count"]}`} />
      </div>
      <div className={styles["articles-grid"]}>
        {Array.from({ length: 12 }).map((_, index) => (
          <div className={styles["article-card"]} key={index}>
            <div className={`${styles["skeleton"]} ${styles["image"]}`} />
            <div className={styles["card-content"]}>
              <div className={styles["card-meta"]}>
                <div className={`${styles["skeleton"]} ${styles["source"]}`} />
                <div className={`${styles["skeleton"]} ${styles["date"]}`} />
              </div>
              <div className={styles["title-lines"]}>
                <div
                  className={`${styles["skeleton"]} ${styles["title-line"]}`}
                />
                <div
                  className={`${styles["skeleton"]} ${styles["title-line"]} ${styles["title-line-short"]}`}
                />
              </div>
              <div className={styles["summary-lines"]}>
                <div
                  className={`${styles["skeleton"]} ${styles["summary-line"]}`}
                />
                <div
                  className={`${styles["skeleton"]} ${styles["summary-line"]}`}
                />
                <div
                  className={`${styles["skeleton"]} ${styles["summary-line"]} ${styles["summary-line-short"]}`}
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

export default ArticlesSkeleton;

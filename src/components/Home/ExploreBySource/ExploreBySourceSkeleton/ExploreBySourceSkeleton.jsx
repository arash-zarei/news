import styles from "./ExploreBySourceSkeleton.module.css";

function ExploreBySourceSkeleton() {
  return (
    <section className={styles["explore-by-source-skeleton"]}>
      <div className={styles["section-header"]}>
        <div className={styles["section-heading"]}>
          <div className={`${styles["skeleton"]} ${styles["eyebrow"]}`} />
          <div className={`${styles["skeleton"]} ${styles["section-title"]}`} />
          <div className={`${styles["skeleton"]} ${styles["description"]}`} />
        </div>
        <div className={`${styles["skeleton"]} ${styles["source-count"]}`} />
      </div>
      <div className={styles["sources-grid"]}>
        {Array.from({ length: 8 }).map((_, index) => (
          <article className={styles["source-card"]} key={index}>
            <div className={styles["card-top"]}>
              <div
                className={`${styles["skeleton"]} ${styles["source-icon"]}`}
              />
              <div
                className={`${styles["skeleton"]} ${styles["source-indicator"]}`}
              />
            </div>
            <div className={styles["card-content"]}>
              <div
                className={`${styles["skeleton"]} ${styles["source-name"]}`}
              />
              <div
                className={`${styles["skeleton"]} ${styles["description-line"]}`}
              />
              <div
                className={`${styles["skeleton"]} ${styles["description-line-short"]}`}
              />
            </div>
            <div className={styles["card-bottom"]}>
              <div
                className={`${styles["skeleton"]} ${styles["article-count"]}`}
              />
              <div
                className={`${styles["skeleton"]} ${styles["source-link"]}`}
              />
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default ExploreBySourceSkeleton;

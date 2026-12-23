import styles from "./ContentGridSkeleton.module.css";

function ContentGridSkeleton({ count = 12, renderItem }) {
  return (
    <section className={styles["skeleton-section"]}>
      <div className={styles["grid-header"]}>
        <div className={styles["grid-heading"]}>
          <div className={`${styles["skeleton"]} ${styles["eyebrow"]}`} />
          <div className={`${styles["skeleton"]} ${styles["title"]}`} />
        </div>

        <div className={`${styles["skeleton"]} ${styles["count"]}`} />
      </div>
      <div className={styles["skeleton-grid"]}>
        {Array.from({ length: count }).map((_, index) => (
          <div key={index}>
            {renderItem ? renderItem(index) : <DefaultCardSkeleton />}
          </div>
        ))}
      </div>
    </section>
  );
}

function DefaultCardSkeleton() {
  return (
    <div className={styles["skeleton-card"]}>
      <div className={`${styles["skeleton"]} ${styles["image"]}`} />
      <div className={styles["card-content"]}>
        <div className={styles["card-meta"]}>
          <div className={`${styles["skeleton"]} ${styles["source"]}`} />
          <div className={`${styles["skeleton"]} ${styles["date"]}`} />
        </div>

        <div className={`${styles["skeleton"]} ${styles["card-title"]}`} />
        <div
          className={`${styles["skeleton"]} ${styles["card-title-short"]}`}
        />
        <div className={styles["summary"]}>
          <div className={`${styles["skeleton"]} ${styles["summary-line"]}`} />
          <div className={`${styles["skeleton"]} ${styles["summary-line"]}`} />
          <div
            className={`${styles["skeleton"]} ${styles["summary-line-short"]}`}
          />
        </div>
        <div className={styles["card-footer"]}>
          <div className={`${styles["skeleton"]} ${styles["footer-label"]}`} />
          <div className={`${styles["skeleton"]} ${styles["footer-link"]}`} />
        </div>
      </div>
    </div>
  );
}

export default ContentGridSkeleton;

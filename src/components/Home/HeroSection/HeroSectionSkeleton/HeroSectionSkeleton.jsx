import styles from "./HeroSectionSkeleton.module.css";

function HeroSectionSkeleton() {
  return (
    <section className={styles["hero-section-skeleton"]}>
      <div className={styles["skeleton-overlay"]} />
      <div className={styles["skeleton-content"]}>
        <div className={`${styles["skeleton"]} ${styles["skeleton-label"]}`} />
        <div className={styles["skeleton-text"]}>
          <div
            className={`${styles["skeleton"]} ${styles["skeleton-source"]}`}
          />
          <div className={styles["skeleton-title"]}>
            <div className={`${styles["skeleton"]} ${styles["title-line"]}`} />
            <div className={`${styles["skeleton"]} ${styles["title-line"]}`} />
            <div
              className={`${styles["skeleton"]} ${styles["title-line-short"]}`}
            />
          </div>
          <div className={styles["skeleton-summary"]}>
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
          <div className={`${styles["skeleton"]} ${styles["skeleton-date"]}`} />
          <div
            className={`${styles["skeleton"]} ${styles["skeleton-button"]}`}
          />
        </div>
        <div className={styles["skeleton-bottom"]}>
          <div className={`${styles["skeleton"]} ${styles["bottom-text"]}`} />
          <div
            className={`${styles["skeleton"]} ${styles["bottom-text-short"]}`}
          />
        </div>
      </div>
    </section>
  );
}

export default HeroSectionSkeleton;

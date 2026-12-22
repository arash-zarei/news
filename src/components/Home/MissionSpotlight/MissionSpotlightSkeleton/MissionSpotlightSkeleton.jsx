import styles from "./MissionSpotlightSkeleton.module.css";

function MissionSpotlightSkeleton() {
  return (
    <section className={styles["mission-spotlight-skeleton"]}>
      <div className={styles["section-header"]}>
        <div className={styles["section-heading"]}>
          <div className={`${styles["skeleton"]} ${styles["eyebrow"]}`} />
          <div className={`${styles["skeleton"]} ${styles["section-title"]}`} />
          <div className={`${styles["skeleton"]} ${styles["description"]}`} />
        </div>
        <div className={`${styles["skeleton"]} ${styles["view-all"]}`} />
      </div>
      <div className={styles["missions-grid"]}>
        <article className={styles["featured-mission"]}>
          <div className={styles["featured-overlay"]} />
          <div className={`${styles["skeleton"]} ${styles["category"]}`} />
          <div className={styles["featured-content"]}>
            <div className={styles["featured-meta"]}>
              <div className={`${styles["skeleton"]} ${styles["source"]}`} />
              <div className={`${styles["skeleton"]} ${styles["date"]}`} />
            </div>
            <div
              className={`${styles["skeleton"]} ${styles["mission-name"]}`}
            />
            <div
              className={`${styles["skeleton"]} ${styles["featured-title"]}`}
            />
            <div
              className={`${styles["skeleton"]} ${styles["featured-title-short"]}`}
            />
            <div className={`${styles["skeleton"]} ${styles["summary"]}`} />
            <div className={`${styles["skeleton"]} ${styles["summary"]}`} />
            <div
              className={`${styles["skeleton"]} ${styles["summary-short"]}`}
            />
            <div
              className={`${styles["skeleton"]} ${styles["featured-button"]}`}
            />
          </div>
        </article>
        <div className={styles["secondary-missions"]}>
          {Array.from({ length: 2 }).map((_, index) => (
            <article className={styles["mission-card"]} key={index}>
              <div className={`${styles["skeleton"]} ${styles["image"]}`} />
              <div className={styles["card-content"]}>
                <div className={styles["card-meta"]}>
                  <div
                    className={`${styles["skeleton"]} ${styles["source"]}`}
                  />
                  <div className={`${styles["skeleton"]} ${styles["date"]}`} />
                </div>
                <div
                  className={`${styles["skeleton"]} ${styles["mission-name"]}`}
                />
                <div className={`${styles["skeleton"]} ${styles["title"]}`} />
                <div
                  className={`${styles["skeleton"]} ${styles["title-short"]}`}
                />
                <div
                  className={`${styles["skeleton"]} ${styles["read-link"]}`}
                />
              </div>
            </article>
          ))}
        </div>
      </div>
      <div className={styles["mission-footer"]}>
        <div className={`${styles["skeleton"]} ${styles["footer-icon"]}`} />
        <div className={`${styles["skeleton"]} ${styles["footer-text"]}`} />
        <div className={`${styles["skeleton"]} ${styles["footer-line"]}`} />
      </div>
    </section>
  );
}

export default MissionSpotlightSkeleton;

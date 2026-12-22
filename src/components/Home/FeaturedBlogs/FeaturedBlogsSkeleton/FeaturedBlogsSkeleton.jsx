import styles from "./FeaturedBlogsSkeleton.module.css";

function FeaturedBlogsSkeleton() {
  return (
    <section className={styles["featured-blogs-skeleton"]}>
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
      <div className={styles["blogs-grid"]}>
        <article className={styles["featured-card"]}>
          <div
            className={`${styles["skeleton"]} ${styles["featured-image"]}`}
          />
          <div className={styles["featured-content"]}>
            <div className={styles["card-meta"]}>
              <div className={`${styles["skeleton"]} ${styles["source"]}`} />
              <div className={`${styles["skeleton"]} ${styles["date"]}`} />
            </div>
            <div
              className={`${styles["skeleton"]} ${styles["featured-title"]}`}
            />
            <div
              className={`${styles["skeleton"]} ${styles["featured-title-short"]}`}
            />
            <div className={styles["summary-wrapper"]}>
              <div className={`${styles["skeleton"]} ${styles["summary"]}`} />
              <div className={`${styles["skeleton"]} ${styles["summary"]}`} />
              <div
                className={`${styles["skeleton"]} ${styles["summary-short"]}`}
              />
            </div>
            <div className={`${styles["skeleton"]} ${styles["read-blog"]}`} />
          </div>
        </article>
        <div className={styles["secondary-blogs"]}>
          {Array.from({ length: 2 }).map((_, index) => (
            <article className={styles["secondary-card"]} key={index}>
              <div
                className={`${styles["skeleton"]} ${styles["secondary-image"]}`}
              />
              <div className={styles["secondary-content"]}>
                <div className={styles["card-meta"]}>
                  <div
                    className={`${styles["skeleton"]} ${styles["source"]}`}
                  />
                  <div className={`${styles["skeleton"]} ${styles["date"]}`} />
                </div>
                <div
                  className={`${styles["skeleton"]} ${styles["secondary-title"]}`}
                />
                <div
                  className={`${styles["skeleton"]} ${styles["secondary-title-short"]}`}
                />
                <div
                  className={`${styles["skeleton"]} ${styles["read-blog"]}`}
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default FeaturedBlogsSkeleton;

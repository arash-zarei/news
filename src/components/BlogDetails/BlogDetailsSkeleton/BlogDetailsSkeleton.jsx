import styles from "./BlogDetailsSkeleton.module.css";

function BlogDetailsSkeleton() {
  return (
    <section className={styles["blog-details-skeleton"]}>
      <div className={styles["breadcrumb"]} />
      <div className={styles["blog-header"]}>
        <div className={styles["category"]} />
        <div className={styles["title"]} />
        <div className={styles["title-short"]} />
        <div className={styles["summary"]}>
          <div />
          <div />
          <div className={styles["summary-short"]} />
        </div>
        <div className={styles["blog-meta"]}>
          <div />
          <div />
          <div />
        </div>
      </div>
      <div className={styles["blog-image"]} />
      <div className={styles["blog-content"]}>
        <div className={styles["content-heading"]} />
        <div className={styles["content-box"]}>
          <div />
          <div />
          <div />
          <div className={styles["content-line-short"]} />
        </div>
        <div className={styles["content-button"]} />
      </div>
    </section>
  );
}

export default BlogDetailsSkeleton;

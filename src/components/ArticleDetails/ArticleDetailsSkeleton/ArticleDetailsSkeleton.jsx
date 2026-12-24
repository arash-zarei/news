import styles from "./ArticleDetailsSkeleton.module.css";

function ArticleDetailsSkeleton() {
  return (
    <section className={styles["article-details-skeleton"]}>
      <div className={styles["breadcrumb"]} />
      <div className={styles["article-header"]}>
        <div className={styles["source"]} />
        <div className={styles["title"]} />
        <div className={styles["title-short"]} />
        <div className={styles["meta"]} />
      </div>
      <div className={styles["article-image"]} />
      <div className={styles["article-content"]}>
        <div className={styles["summary"]} />
        <div className={styles["content-line"]} />
        <div className={styles["content-line"]} />
        <div className={styles["content-line"]} />
        <div className={styles["content-line-short"]} />
        <div className={styles["content-line"]} />
        <div className={styles["content-line"]} />
        <div className={styles["content-line-short"]} />
      </div>
    </section>
  );
}

export default ArticleDetailsSkeleton;

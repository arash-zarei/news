import styles from "./ContentDetailsSkeleton.module.css";

function ContentDetailsSkeleton({ type = "article" }) {
  return (
    <div className={`${styles["content-details-skeleton"]} ${styles[type]}`}>
      <div className={styles["details-heading"]}>
        <div className={styles["eyebrow"]} />
        <div className={styles["content-type"]} />
        <div className={styles["title"]}>
          <span />
          <span />
          <span />
        </div>
        <div className={styles["summary"]}>
          <span />
          <span />
        </div>
        <div className={styles["meta"]}>
          <span />
          <span />
          <span />
        </div>
      </div>
      <div className={styles["image"]} />
      <div className={styles["details-body"]}>
        <div className={styles["body-heading"]} />
        <div className={styles["body-text"]}>
          <span />
          <span />
          <span />
          <span />
        </div>
        <div className={styles["original-link"]} />
      </div>
    </div>
  );
}

export default ContentDetailsSkeleton;

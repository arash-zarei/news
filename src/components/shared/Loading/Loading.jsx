import styles from "./Loading.module.css";

function Loading({ message = "Loading the latest news..." }) {
  return (
    <section className={styles["loading"]} aria-label="Loading">
      <div className={styles["loading-header"]}>
        <span className={styles["loading-indicator"]}></span>
        <span>{message}</span>
      </div>
      <div className={styles["skeleton-grid"]}>
        {Array.from({ length: 6 }).map((_, index) => (
          <article className={styles["skeleton-card"]} key={index}>
            <div className={styles["skeleton-image"]}></div>
            <div className={styles["skeleton-content"]}>
              <div className={styles["skeleton-line"]}></div>
              <div className={styles["skeleton-line"]}></div>
              <div className={styles["skeleton-line short"]}></div>
              <div className={styles["skeleton-footer"]}>
                <div className={styles["skeleton-circle"]}></div>
                <div className={styles["skeleton-line small"]}></div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Loading;

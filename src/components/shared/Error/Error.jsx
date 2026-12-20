import { FiAlertTriangle, FiRefreshCw } from "react-icons/fi";
import styles from "./Error.module.css";

function Error({
  title = "Something went wrong!",
  message = "We couldn't load the latest news. Please check your internet connection and try again.",
  onRetry,
}) {
  return (
    <section className={styles["error"]}>
      <div className={styles["error-content"]}>
        <div className={styles["error-icon-wrapper"]}>
          <div className={styles["error-icon-circle"]}>
            <FiAlertTriangle />
          </div>
          <span className={styles["error-decoration"]}></span>
        </div>
        <span className={styles["error-label"]}>CONNECTION ERROR</span>
        <h2 className={styles["error-title"]}>{title}</h2>
        <p className={styles["error-message"]}>{message}</p>
        {onRetry && (
          <button
            className={styles["retry-button"]}
            onClick={onRetry}
            type="button"
          >
            <FiRefreshCw />
            <span>Try Again</span>
          </button>
        )}
        <div className={styles["error-footer"]}>
          <span className={styles["error-status-dot"]}></span>
          This might be a temporary issue
        </div>
      </div>
    </section>
  );
}

export default Error;

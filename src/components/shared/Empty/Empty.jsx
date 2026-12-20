import { FiInbox, FiArrowRight } from "react-icons/fi";
import styles from "./Empty.module.css";

function Empty({
  title = "No news found!",
  message = "There are no articles to display right now. Check back later for the latest updates.",
  actionLabel,
  onAction,
}) {
  return (
    <section className={styles["empty"]}>
      <div className={styles["empty-content"]}>
        <div className={styles["empty-illustration"]}>
          <div className={styles["empty-circle"]}>
            <FiInbox />
          </div>
          <span className={styles["empty-orbit"]}></span>
          <span className={styles["empty-star"]}>✦</span>
          <span className={styles["empty-star-two"]}>✧</span>
        </div>
        <span className={styles["empty-label"]}>NOTHING TO SHOW</span>
        <h2 className={styles["empty-title"]}>{title}</h2>
        <p className={styles["empty-message"]}>{message}</p>
        {actionLabel && onAction && (
          <button
            className={styles["empty-button"]}
            onClick={onAction}
            type="button"
          >
            {actionLabel}
            <FiArrowRight />
          </button>
        )}
      </div>
    </section>
  );
}

export default Empty;

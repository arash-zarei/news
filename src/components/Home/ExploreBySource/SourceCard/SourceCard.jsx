import { FiArrowUpRight, FiRadio } from "react-icons/fi";
import { Link } from "react-router-dom";
import styles from "./SourceCard.module.css";

function SourceCard({ source }) {
  const { name, count } = source;

  return (
    <article className={styles["source-card"]}>
      <div className={styles["card-top"]}>
        <div className={styles["source-icon"]}>
          <FiRadio />
        </div>
        <span className={styles["source-indicator"]}>
          <span />
          NEWS SOURCE
        </span>
      </div>
      <div className={styles["card-content"]}>
        <h3 className={styles["source-name"]}>{name}</h3>
        <p className={styles["source-description"]}>
          Explore the latest stories and updates from {name}.
        </p>
      </div>
      <div className={styles["card-bottom"]}>
        <span className={styles["article-count"]}>
          {count} {count === 1 ? "ARTICLE" : "ARTICLES"}
        </span>
        <Link
          to={`/articles?news_site=${encodeURIComponent(name)}`}
          className={styles["source-link"]}
          aria-label={`Explore news from ${name}`}
        >
          <FiArrowUpRight />
        </Link>
      </div>
    </article>
  );
}

export default SourceCard;

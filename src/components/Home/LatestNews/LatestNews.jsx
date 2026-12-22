import { FiArrowRight } from "react-icons/fi";
import { Link } from "react-router-dom";
import styles from "./LatestNews.module.css";
import NewsCard from "./NewsCard/NewsCard";

function LatestNews({ data = [] }) {
  if (!data.length) return null;

  return (
    <section className={styles["latest-news"]}>
      <div className={styles["section-header"]}>
        <div className={styles["section-heading"]}>
          <span className={styles["section-eyebrow"]}>STAY INFORMED</span>
          <h2 className={styles["section-title"]}>Latest Space News</h2>
          <p className={styles["section-description"]}>
            The latest discoveries, missions, and developments from across the
            universe.
          </p>
        </div>
        <Link to="/articles" className={styles["view-all"]}>
          View All News
          <FiArrowRight />
        </Link>
      </div>
      <div className={styles["news-grid"]}>
        {data.map((article) => (
          <NewsCard key={article.id} article={article} />
        ))}
      </div>
    </section>
  );
}

export default LatestNews;

import ArticleCard from "../ArticleCard/ArticleCard";
import styles from "./ArticlesGrid.module.css";

function ArticlesGrid({ data = [] }) {
  if (!data.length) return null;

  return (
    <section className={styles["articles-grid-section"]}>
      <div className={styles["grid-header"]}>
        <div className={styles["grid-heading"]}>
          <span className={styles["grid-eyebrow"]}>THE SPACE JOURNAL</span>
          <h2 className={styles["grid-title"]}>Latest Articles</h2>
        </div>
        <span className={styles["articles-count"]}>{data.length} ARTICLES</span>
      </div>
      <div className={styles["articles-grid"]}>
        {data.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </section>
  );
}

export default ArticlesGrid;

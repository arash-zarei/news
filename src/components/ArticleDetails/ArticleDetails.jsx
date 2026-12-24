import { FiArrowUpRight, FiCalendar, FiClock } from "react-icons/fi";
import { GiFireworkRocket } from "react-icons/gi";

import styles from "./ArticleDetails.module.css";

function ArticleDetails({ article }) {
  if (!article) return null;

  const {
    title,
    summary,
    image_url,
    news_site,
    published_at,
    url,
    authors = [],
  } = article;

  const validDate =
    published_at && !Number.isNaN(new Date(published_at).getTime());

  const formattedDate = validDate
    ? new Date(published_at).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "Recently published";

  const authorNames = authors.map((author) => author.name).filter(Boolean);

  return (
    <article className={styles["article-details"]}>
      <div className={styles["article-header"]}>
        <div className={styles["article-category"]}>
          <span />
          SPACE NEWS
        </div>
        <h1 className={styles["article-title"]}>{title}</h1>
        {summary && <p className={styles["article-summary"]}>{summary}</p>}
        <div className={styles["article-meta"]}>
          <span className={styles["article-source"]}>
            {news_site || "Space News"}
          </span>
          <span className={styles["meta-divider"]} />
          <span className={styles["meta-item"]}>
            <FiCalendar />
            {formattedDate}
          </span>
          {authorNames.length > 0 && (
            <>
              <span className={styles["meta-divider"]} />
              <span className={styles["meta-item"]}>
                {authorNames.join(", ")}
              </span>
            </>
          )}
        </div>
      </div>
      <div className={styles["article-image-wrapper"]}>
        {image_url ? (
          <img
            src={image_url}
            alt={title || "Space news"}
            className={styles["article-image"]}
          />
        ) : (
          <div className={styles["image-placeholder"]}>
            <GiFireworkRocket />
            <span>IMAGE UNAVAILABLE</span>
          </div>
        )}
      </div>
      <div className={styles["article-body"]}>
        <div className={styles["body-heading"]}>
          <FiClock />
          <span>ARTICLE OVERVIEW</span>
        </div>
        <p className={styles["article-body-text"]}>
          {summary || "No article summary is available."}
        </p>
        {url && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles["original-article-link"]}
          >
            Read Original Article
            <FiArrowUpRight />
          </a>
        )}
      </div>
    </article>
  );
}

export default ArticleDetails;

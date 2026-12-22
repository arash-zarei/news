import { useState } from "react";
import { FiArrowUpRight, FiClock, FiExternalLink } from "react-icons/fi";
import { GiFireworkRocket } from "react-icons/gi";
import styles from "./ArticleCard.module.css";

function ArticleCard({ article }) {
  const {
    title,
    summary,
    image_url,
    news_site,
    published_at,
    url,
    featured,
    launches = [],
    events = [],
  } = article;

  const [imageError, setImageError] = useState(!image_url);

  const formatDate = (date) => {
    if (!date || Number.isNaN(new Date(date).getTime())) {
      return "Recently published";
    }

    return new Date(date).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
    });
  };

  const hasMission = launches.length > 0 || events.length > 0;

  return (
    <article className={styles["article-card"]}>
      <div className={styles["image-wrapper"]}>
        {!imageError ? (
          <img
            src={image_url}
            alt={title || "Space news"}
            className={styles["article-image"]}
            loading="lazy"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className={styles["image-placeholder"]}>
            <GiFireworkRocket className={styles["placeholder-icon"]} />
            <span>IMAGE UNAVAILABLE</span>
          </div>
        )}
        <div className={styles["image-overlay"]} />
        {featured && <span className={styles["featured-badge"]}>FEATURED</span>}
        {hasMission && (
          <span className={styles["mission-badge"]}>MISSION RELATED</span>
        )}
        {url && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles["image-arrow"]}
            aria-label={`Read ${title}`}
          >
            <FiArrowUpRight />
          </a>
        )}
      </div>
      <div className={styles["card-content"]}>
        <div className={styles["card-meta"]}>
          <span className={styles["article-source"]}>
            {news_site || "Space News"}
          </span>

          <span className={styles["article-date"]}>
            <FiClock />
            {formatDate(published_at)}
          </span>
        </div>
        <h3 className={styles["article-title"]}>
          {url ? (
            <a href={url} target="_blank" rel="noopener noreferrer">
              {title || "Untitled Article"}
            </a>
          ) : (
            title || "Untitled Article"
          )}
        </h3>
        {summary && <p className={styles["article-summary"]}>{summary}</p>}
        <div className={styles["card-footer"]}>
          <span className={styles["footer-label"]}>ORBIT / SPACE NEWS</span>
          {url && (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles["read-article"]}
            >
              Read Article
              <FiExternalLink />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default ArticleCard;

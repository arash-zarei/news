import { useState } from "react";
import { FiArrowRight, FiClock, FiArrowUpRight } from "react-icons/fi";
import { GiFireworkRocket } from "react-icons/gi";
import styles from "./NewsCard.module.css";

function NewsCard({ article }) {
  const { title, summary, image_url, news_site, published_at, url } = article;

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

  const imageContent = (
    <div className={styles["image-wrapper"]}>
      {!imageError ? (
        <img
          src={image_url}
          alt={title || "Space news"}
          className={styles["news-image"]}
          loading="lazy"
          onError={() => setImageError(true)}
        />
      ) : (
        <div className={styles["image-placeholder"]}>
          <GiFireworkRocket className={styles["placeholder-icon"]} />
          <span>IMAGE UNAVAILABLE</span>
        </div>
      )}

      {!imageError && (
        <span className={styles["image-arrow"]}>
          <FiArrowUpRight />
        </span>
      )}
    </div>
  );

  return (
    <article className={styles["news-card"]}>
      {url ? (
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className={styles["image-link"]}
          aria-label={`Read ${title}`}
        >
          {imageContent}
        </a>
      ) : (
        imageContent
      )}
      <div className={styles["card-content"]}>
        <div className={styles["card-meta"]}>
          <span className={styles["news-source"]}>
            {news_site || "Space News"}
          </span>
          <span className={styles["news-date"]}>
            <FiClock />
            {formatDate(published_at)}
          </span>
        </div>
        <h3 className={styles["news-title"]}>
          {url ? (
            <a href={url} target="_blank" rel="noopener noreferrer">
              {title}
            </a>
          ) : (
            title
          )}
        </h3>
        {summary && <p className={styles["news-summary"]}>{summary}</p>}
        {url && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles["read-story"]}
          >
            Read Story
            <FiArrowRight />
          </a>
        )}
      </div>
    </article>
  );
}

export default NewsCard;

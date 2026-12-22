import { useState } from "react";
import { FiArrowUpRight, FiClock } from "react-icons/fi";
import { GiFireworkRocket } from "react-icons/gi";

import styles from "./BlogCard.module.css";

function BlogCard({ blog, featured = false }) {
  const { title, summary, image_url, news_site, published_at, url } = blog;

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

  const cardClass = featured
    ? `${styles["blog-card"]} ${styles["featured"]}`
    : styles["blog-card"];

  return (
    <article className={cardClass}>
      <a
        href={url || undefined}
        target={url ? "_blank" : undefined}
        rel={url ? "noopener noreferrer" : undefined}
        className={styles["image-link"]}
        aria-label={title ? `Read ${title}` : "Read blog"}
        onClick={!url ? (event) => event.preventDefault() : undefined}
      >
        <div className={styles["image-wrapper"]}>
          {!imageError ? (
            <img
              src={image_url}
              alt={title || "Space blog"}
              className={styles["blog-image"]}
              loading="lazy"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className={styles["image-placeholder"]}>
              <GiFireworkRocket className={styles["placeholder-icon"]} />
              <span>IMAGE UNAVAILABLE</span>
            </div>
          )}
          {featured && (
            <span className={styles["featured-label"]}>EDITOR'S PICK</span>
          )}
          {url && (
            <span className={styles["image-arrow"]}>
              <FiArrowUpRight />
            </span>
          )}
        </div>
      </a>
      <div className={styles["card-content"]}>
        <div className={styles["card-meta"]}>
          <span className={styles["blog-source"]}>
            {news_site || "Space News"}
          </span>
          <span className={styles["blog-date"]}>
            <FiClock />
            {formatDate(published_at)}
          </span>
        </div>
        <h3 className={styles["blog-title"]}>
          {url ? (
            <a href={url} target="_blank" rel="noopener noreferrer">
              {title}
            </a>
          ) : (
            title
          )}
        </h3>
        {featured && summary && (
          <p className={styles["blog-summary"]}>{summary}</p>
        )}
        {url && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles["read-blog"]}
          >
            Read Article
            <FiArrowUpRight />
          </a>
        )}
      </div>
    </article>
  );
}

export default BlogCard;

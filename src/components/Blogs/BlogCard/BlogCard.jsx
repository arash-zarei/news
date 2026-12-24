import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiClock,
  FiBookOpen,
  FiExternalLink,
} from "react-icons/fi";
import { GiFireworkRocket } from "react-icons/gi";

import styles from "./BlogCard.module.css";

function BlogCard({ blog }) {
  const {
    id,
    title,
    summary,
    image_url,
    news_site,
    published_at,
    url,
    authors = [],
  } = blog;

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

  const authorNames = authors
    .map((author) => (typeof author === "string" ? author : author.name))
    .filter(Boolean);

  return (
    <article className={styles["blog-card"]}>
      <Link
        to={`/blogs/${id}`}
        className={styles["image-link"]}
        aria-label={`View ${title || "blog"} details`}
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
          <div className={styles["image-overlay"]} />
          <span className={styles["blog-category"]}>
            <FiBookOpen />
            SPACE JOURNAL
          </span>
          <span className={styles["image-arrow"]}>
            <FiArrowUpRight />
          </span>
        </div>
      </Link>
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
          <Link to={`/blogs/${id}`}>{title || "Untitled Blog"}</Link>
        </h3>
        {summary && <p className={styles["blog-summary"]}>{summary}</p>}
        <div className={styles["card-footer"]}>
          <div className={styles["blog-authors"]}>
            {authorNames.length > 0 ? (
              <>
                <span className={styles["author-label"]}>BY</span>
                <span className={styles["author-name"]}>
                  {authorNames.slice(0, 2).join(", ")}
                </span>
              </>
            ) : (
              <span className={styles["author-label"]}>ORBIT JOURNAL</span>
            )}
          </div>
          <div className={styles["footer-actions"]}>
            <Link to={`/blogs/${id}`} className={styles["read-blog"]}>
              Read More
              <FiArrowUpRight />
            </Link>
            {url && (
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles["original-blog"]}
                aria-label="Read original blog"
              >
                <FiExternalLink />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export default BlogCard;

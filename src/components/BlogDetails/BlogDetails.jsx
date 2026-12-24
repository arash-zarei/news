import { FiArrowUpRight, FiCalendar, FiClock } from "react-icons/fi";
import { GiFireworkRocket } from "react-icons/gi";
import styles from "./BlogDetails.module.css";
import { useState } from "react";

function BlogDetails({ blog }) {
  const [imageError, setImageError] = useState(false);
  if (!blog) return null;

  const {
    title,
    summary,
    image_url,
    news_site,
    published_at,
    url,
    authors = [],
  } = blog;

  const validDate =
    published_at && !Number.isNaN(new Date(published_at).getTime());

  const formattedDate = validDate
    ? new Date(published_at).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "Recently published";

  const authorNames = authors
    .map((author) => (typeof author === "string" ? author : author.name))
    .filter(Boolean);

  return (
    <article className={styles["blog-details"]}>
      <div className={styles["blog-header"]}>
        <div className={styles["blog-category"]}>
          <span />
          SPACE JOURNAL
        </div>
        <h1 className={styles["blog-title"]}>{title}</h1>
        {summary && <p className={styles["blog-summary"]}>{summary}</p>}
        <div className={styles["blog-meta"]}>
          <span className={styles["blog-source"]}>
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
      <div className={styles["blog-image-wrapper"]}>
        {!imageError ? (
          <img
            src={image_url}
            alt={title || "Space blog"}
            className={styles["blog-image"]}
            onError={() => setImageError(true)}
          />
        ) : (
          <div className={styles["image-placeholder"]}>
            <GiFireworkRocket />
            <span>IMAGE UNAVAILABLE</span>
          </div>
        )}
      </div>
      <div className={styles["blog-body"]}>
        <div className={styles["body-heading"]}>
          <FiClock />
          <span>STORY OVERVIEW</span>
        </div>
        <p className={styles["blog-body-text"]}>
          {summary || "No blog summary is available."}
        </p>
        {url && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles["original-blog-link"]}
          >
            Read Original Article
            <FiArrowUpRight />
          </a>
        )}
      </div>
    </article>
  );
}

export default BlogDetails;

import { useState } from "react";
import { FiArrowUpRight, FiClock, FiFileText } from "react-icons/fi";
import { GiFireworkRocket } from "react-icons/gi";

import styles from "./ReportCard.module.css";

function ReportCard({ report }) {
  const {
    title,
    summary,
    image_url,
    news_site,
    published_at,
    url,
    authors = [],
  } = report;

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

  const authorNames = authors.map((author) => author.name).filter(Boolean);

  return (
    <article className={styles["report-card"]}>
      <a
        href={url || undefined}
        target={url ? "_blank" : undefined}
        rel={url ? "noopener noreferrer" : undefined}
        className={styles["image-link"]}
        aria-label={title ? `Read ${title}` : "Read report"}
        onClick={!url ? (event) => event.preventDefault() : undefined}
      >
        <div className={styles["image-wrapper"]}>
          {!imageError ? (
            <img
              src={image_url}
              alt={title || "Space report"}
              className={styles["report-image"]}
              loading="lazy"
              onError={() => setImageError(true)}
            />
          ) : (
            <div className={styles["image-placeholder"]}>
              <GiFireworkRocket className={styles["placeholder-icon"]} />
              <span>IMAGE UNAVAILABLE</span>
            </div>
          )}
          <span className={styles["report-badge"]}>
            <FiFileText />
            OFFICIAL REPORT
          </span>
          {url && (
            <span className={styles["image-arrow"]}>
              <FiArrowUpRight />
            </span>
          )}
        </div>
      </a>
      <div className={styles["card-content"]}>
        <div className={styles["card-meta"]}>
          <span className={styles["report-source"]}>
            {news_site || "Space News"}
          </span>
          <span className={styles["report-date"]}>
            <FiClock />
            {formatDate(published_at)}
          </span>
        </div>
        <h3 className={styles["report-title"]}>
          {url ? (
            <a href={url} target="_blank" rel="noopener noreferrer">
              {title}
            </a>
          ) : (
            title
          )}
        </h3>
        {summary && <p className={styles["report-summary"]}>{summary}</p>}
        {authorNames.length > 0 && (
          <div className={styles["report-authors"]}>
            <span>BY</span>
            {authorNames.slice(0, 2).join(", ")}
          </div>
        )}
        {url && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles["read-report"]}
          >
            Read Full Report
            <FiArrowUpRight />
          </a>
        )}
      </div>
    </article>
  );
}

export default ReportCard;

import { useState } from "react";
import { Link } from "react-router-dom";
import {
  FiArrowUpRight,
  FiClock,
  FiFileText,
  FiUsers,
  FiExternalLink,
} from "react-icons/fi";
import { GiFireworkRocket } from "react-icons/gi";

import styles from "./ReportCard.module.css";

function ReportCard({ report }) {
  const {
    id,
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

  const authorNames = authors
    .map((author) => (typeof author === "string" ? author : author.name))
    .filter(Boolean);

  return (
    <article className={styles["report-card"]}>
      <Link
        to={`/reports/${id}`}
        className={styles["image-link"]}
        aria-label={`View ${title || "report"} details`}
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
          <div className={styles["image-overlay"]} />
          <span className={styles["report-badge"]}>
            <FiFileText />
            SPACE REPORT
          </span>
          <span className={styles["image-arrow"]}>
            <FiArrowUpRight />
          </span>
        </div>
      </Link>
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
          <Link to={`/reports/${id}`}>{title || "Untitled Report"}</Link>
        </h3>
        {summary && <p className={styles["report-summary"]}>{summary}</p>}
        <div className={styles["report-authors"]}>
          <FiUsers />
          {authorNames.length > 0 ? (
            <span>{authorNames.slice(0, 2).join(", ")}</span>
          ) : (
            <span>ORBIT RESEARCH DESK</span>
          )}
        </div>
        <div className={styles["card-footer"]}>
          <span className={styles["footer-label"]}>ORBIT / DOCUMENTS</span>
          <div className={styles["footer-actions"]}>
            <Link to={`/reports/${id}`} className={styles["read-report"]}>
              Read More
              <FiArrowUpRight />
            </Link>
            {url && (
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className={styles["original-report"]}
                aria-label="Read original report"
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

export default ReportCard;

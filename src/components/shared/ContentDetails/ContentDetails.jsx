import {
  FiArrowUpRight,
  FiCalendar,
  FiClock,
  FiExternalLink,
  FiUser,
} from "react-icons/fi";
import { GiFireworkRocket } from "react-icons/gi";
import { useState } from "react";
import styles from "./ContentDetails.module.css";

function ContentDetails({ data, type = "article" }) {
  const [imageError, setImageError] = useState(false);

  if (!data) return null;

  const {
    id,
    title,
    summary,
    image_url,
    news_site,
    published_at,
    url,
    authors = [],
  } = data;

  const formattedDate =
    published_at && !Number.isNaN(new Date(published_at).getTime())
      ? new Date(published_at).toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })
      : "Recently published";

  const authorNames = authors
    .map((author) => (typeof author === "string" ? author : author.name))
    .filter(Boolean);

  const contentConfig = {
    article: {
      label: "SPACE NEWS",
      eyebrow: "LATEST UPDATES",
      overview: "STORY OVERVIEW",
    },
    blog: {
      label: "SPACE BLOG",
      eyebrow: "FROM THE COMMUNITY",
      overview: "BLOG OVERVIEW",
    },
    report: {
      label: "SPACE REPORT",
      eyebrow: "RESEARCH & ANALYSIS",
      overview: "REPORT OVERVIEW",
    },
  };

  const config = contentConfig[type] || contentConfig.article;

  return (
    <article className={styles["content-details"]}>
      <div className={styles["details-heading"]}>
        <div className={styles["details-eyebrow"]}>
          <span />
          {config.eyebrow}
        </div>
        <span className={styles["content-type"]}>{config.label}</span>
        <h1 className={styles["details-title"]}>{title}</h1>
        {summary && <p className={styles["details-summary"]}>{summary}</p>}
        <div className={styles["details-meta"]}>
          <span className={styles["meta-item"]}>
            <FiExternalLink />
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
                <FiUser />
                {authorNames.join(", ")}
              </span>
            </>
          )}
        </div>
      </div>
      <div className={styles["details-image-wrapper"]}>
        {image_url && !imageError ? (
          <img
            src={image_url}
            alt={title || "Space content"}
            className={styles["details-image"]}
            onError={() => setImageError(true)}
          />
        ) : (
          <div className={styles["image-placeholder"]}>
            <GiFireworkRocket />
            <span>IMAGE UNAVAILABLE</span>
          </div>
        )}
      </div>
      <div className={styles["details-body"]}>
        <div className={styles["body-heading"]}>
          <FiClock />
          <span>{config.overview}</span>
        </div>
        <p className={styles["body-text"]}>
          {summary || "No summary is available for this content."}
        </p>
        {type === "report" && id && (
          <span className={styles["report-id"]}>REPORT ID: #{id}</span>
        )}
        {url && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles["original-link"]}
          >
            Read Original{" "}
            {type === "blog"
              ? "Blog"
              : type === "report"
                ? "Report"
                : "Article"}
            <FiArrowUpRight />
          </a>
        )}
      </div>
    </article>
  );
}

export default ContentDetails;

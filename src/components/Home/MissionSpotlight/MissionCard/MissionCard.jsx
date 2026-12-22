import { useState } from "react";
import { FiArrowUpRight, FiCalendar, FiExternalLink } from "react-icons/fi";
import { GiFireworkRocket } from "react-icons/gi";
import styles from "./MissionCard.module.css";

function MissionCard({ mission, featured = false }) {
  const {
    title,
    summary,
    image_url,
    news_site,
    published_at,
    url,
    launches = [],
    events = [],
  } = mission;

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

  const missionName = launches[0]?.name || events[0]?.name || "Space Mission";

  const category = launches.length
    ? "LAUNCH MISSION"
    : events.length
      ? "SPACE EVENT"
      : "SPACE EXPLORATION";

  const cardClass = featured
    ? `${styles["mission-card"]} ${styles["featured"]}`
    : styles["mission-card"];

  return (
    <article className={cardClass}>
      <div className={styles["image-wrapper"]}>
        {!imageError ? (
          <img
            src={image_url}
            alt={title || "Space mission"}
            className={styles["mission-image"]}
            loading="lazy"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className={styles["image-placeholder"]}>
            <GiFireworkRocket className={styles["placeholder-icon"]} />
            <span>IMAGE UNAVAILABLE</span>
          </div>
        )}
        {featured && <div className={styles["image-overlay"]} />}
        <span className={styles["mission-category"]}>{category}</span>
        {featured && (
          <span className={styles["featured-label"]}>EDITOR'S SPOTLIGHT</span>
        )}
        {url && (
          <span className={styles["image-arrow"]}>
            <FiArrowUpRight />
          </span>
        )}
      </div>
      <div className={styles["card-content"]}>
        <div className={styles["card-meta"]}>
          <span className={styles["mission-source"]}>
            {news_site || "Space News"}
          </span>
          <span className={styles["mission-date"]}>
            <FiCalendar />
            {formatDate(published_at)}
          </span>
        </div>
        <div className={styles["mission-info"]}>
          <span className={styles["mission-name"]}>{missionName}</span>
          <h3 className={styles["mission-title"]}>{title}</h3>
          {featured && summary && (
            <p className={styles["mission-summary"]}>{summary}</p>
          )}
        </div>
        {url && (
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className={styles["read-mission"]}
          >
            {featured ? "Explore Mission" : "Read Story"}
            <FiExternalLink />
          </a>
        )}
      </div>
    </article>
  );
}

export default MissionCard;

import { FiArrowUpRight, FiClock } from "react-icons/fi";
import styles from "./HeroSection.module.css";

function HeroSection({ data }) {
  if (!data) return null;

  const { title, summary, image_url, news_site, published_at, url } = data;

  const formattedDate = published_at
    ? new Date(published_at).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      })
    : "Recently published";

  const validDate =
    published_at && !Number.isNaN(new Date(published_at).getTime());

  return (
    <section className={styles["hero-section"]}>
      <div className={styles["hero-image-wrapper"]}>
        {image_url && (
          <img
            src={image_url}
            alt={title || "Featured space news"}
            className={styles["hero-image"]}
            onError={(event) => {
              event.currentTarget.style.display = "none";
            }}
          />
        )}
      </div>
      <div className={styles["hero-overlay"]} />
      <div className={styles["hero-content"]}>
        <div className={styles["hero-label"]}>
          <span className={styles["label-dot"]} />
          Featured Story
        </div>
        <div className={styles["hero-text"]}>
          <span className={styles["hero-source"]}>
            {news_site || "Space News"}
          </span>
          <h1 className={styles["hero-title"]}>{title}</h1>
          {summary && <p className={styles["hero-summary"]}>{summary}</p>}
          <div className={styles["hero-meta"]}>
            <span className={styles["hero-date"]}>
              <FiClock />
              {validDate ? formattedDate : "Recently published"}
            </span>
          </div>
          {url && (
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className={styles["read-more"]}
            >
              Read Full Story
              <FiArrowUpRight />
            </a>
          )}
        </div>
        <div className={styles["hero-bottom"]}>
          <span>THE LATEST FROM THE UNIVERSE</span>
          <span>01 / FEATURED</span>
        </div>
      </div>
    </section>
  );
}

export default HeroSection;

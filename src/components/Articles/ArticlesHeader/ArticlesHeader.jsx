import { FiArrowDown, FiRadio } from "react-icons/fi";
import styles from "./ArticlesHeader.module.css";

function ArticlesHeader() {
  return (
    <section className={styles["articles-header"]}>
      <div className={styles["header-top"]}>
        <div className={styles["breadcrumb"]}>
          <span>ORBIT</span>
          <span className={styles["breadcrumb-divider"]}>/</span>
          <span>THE ARCHIVE</span>
        </div>
        <div className={styles["header-status"]}>
          <span className={styles["status-dot"]} />
          SPACE NEWS ARCHIVE
        </div>
      </div>
      <div className={styles["header-content"]}>
        <div className={styles["header-text"]}>
          <span className={styles["header-eyebrow"]}>
            <FiRadio />
            EXPLORE THE UNIVERSE
          </span>
          <h1 className={styles["header-title"]}>
            Space
            <span> Articles.</span>
          </h1>
          <p className={styles["header-description"]}>
            Your destination for the latest discoveries, groundbreaking
            missions, scientific breakthroughs, and stories beyond Earth.
          </p>
        </div>
        <div className={styles["header-side"]}>
          <span className={styles["side-number"]}>01</span>
          <span className={styles["side-divider"]} />
          <span className={styles["side-label"]}>
            KNOWLEDGE
            <br />
            BEYOND
            <br />
            EARTH
          </span>
        </div>
      </div>
      <div className={styles["header-bottom"]}>
        <div className={styles["bottom-label"]}>
          <span className={styles["bottom-dot"]} />
          DISCOVER WHAT'S HAPPENING IN SPACE
        </div>
        <div className={styles["scroll-indicator"]}>
          EXPLORE ARTICLES
          <FiArrowDown />
        </div>
      </div>
    </section>
  );
}

export default ArticlesHeader;

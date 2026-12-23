import { FiArrowDown, FiBookOpen, FiFeather } from "react-icons/fi";
import styles from "./BlogsHeader.module.css";

function BlogsHeader() {
  return (
    <section className={styles["blogs-header"]}>
      <div className={styles["header-top"]}>
        <div className={styles["breadcrumb"]}>
          <span>ORBIT</span>
          <span className={styles["breadcrumb-divider"]}>/</span>
          <span>THE JOURNAL</span>
        </div>
        <div className={styles["header-status"]}>
          <span className={styles["status-dot"]} />
          SPACEFLIGHT JOURNAL
        </div>
      </div>
      <div className={styles["header-content"]}>
        <div className={styles["header-text"]}>
          <span className={styles["header-eyebrow"]}>
            <FiFeather />
            STORIES BEYOND THE HEADLINES
          </span>
          <h1 className={styles["header-title"]}>
            Space
            <span> Journal.</span>
          </h1>
          <p className={styles["header-description"]}>
            Discover deeper perspectives, expert insights, and fascinating
            stories exploring the science, technology, and people shaping
            humanity's future in space.
          </p>
          <div className={styles["header-features"]}>
            <div className={styles["feature-item"]}>
              <FiBookOpen />
              <span>IN-DEPTH STORIES</span>
            </div>
            <span className={styles["feature-divider"]} />
            <div className={styles["feature-item"]}>
              <FiFeather />
              <span>EXPERT PERSPECTIVES</span>
            </div>
          </div>
        </div>
        <div className={styles["header-side"]}>
          <div className={styles["side-orbit"]}>
            <div className={styles["orbit-circle"]} />
            <div className={styles["orbit-planet"]} />
          </div>
          <span className={styles["side-number"]}>02</span>
          <span className={styles["side-label"]}>
            BEYOND
            <br />
            THE
            <br />
            HEADLINES
          </span>
        </div>
      </div>
      <div className={styles["header-bottom"]}>
        <div className={styles["bottom-label"]}>
          <span className={styles["bottom-dot"]} />
          KNOW MORE. EXPLORE FURTHER.
        </div>
        <div className={styles["scroll-indicator"]}>
          EXPLORE STORIES
          <FiArrowDown />
        </div>
      </div>
    </section>
  );
}

export default BlogsHeader;

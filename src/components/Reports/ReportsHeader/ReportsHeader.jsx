import { FiArrowDown, FiFileText, FiActivity, FiGlobe } from "react-icons/fi";
import styles from "./ReportsHeader.module.css";

function ReportsHeader() {
  return (
    <section className={styles["reports-header"]}>
      <div className={styles["header-top"]}>
        <div className={styles["breadcrumb"]}>
          <span>ORBIT</span>
          <span className={styles["breadcrumb-divider"]}>/</span>
          <span>THE REPORTS</span>
        </div>
        <div className={styles["header-status"]}>
          <span className={styles["status-dot"]} />
          SPACEFLIGHT REPORT ARCHIVE
        </div>
      </div>
      <div className={styles["header-content"]}>
        <div className={styles["header-text"]}>
          <span className={styles["header-eyebrow"]}>
            <FiFileText />
            DOCUMENTED SPACE EXPLORATION
          </span>
          <h1 className={styles["header-title"]}>
            Space
            <span> Reports.</span>
          </h1>
          <p className={styles["header-description"]}>
            Explore detailed mission reports, scientific findings, official
            updates, and documented developments from humanity's journey beyond
            Earth.
          </p>
          <div className={styles["header-features"]}>
            <div className={styles["feature-item"]}>
              <FiActivity />
              <span>MISSION UPDATES</span>
            </div>
            <span className={styles["feature-divider"]} />
            <div className={styles["feature-item"]}>
              <FiGlobe />
              <span>SPACE RESEARCH</span>
            </div>
          </div>
        </div>
        <div className={styles["header-side"]}>
          <div className={styles["side-graphic"]}>
            <div className={styles["orbit-circle"]} />
            <div className={styles["orbit-circle-inner"]} />
            <div className={styles["orbit-planet"]} />
            <div className={styles["orbit-point"]} />
          </div>
          <span className={styles["side-number"]}>03</span>
          <span className={styles["side-label"]}>
            FACTS
            <br />
            DATA
            <br />
            DISCOVERY
          </span>
        </div>
      </div>
      <div className={styles["header-bottom"]}>
        <div className={styles["bottom-label"]}>
          <span className={styles["bottom-dot"]} />
          EXPLORE THE FACTS BEHIND SPACE EXPLORATION
        </div>
        <div className={styles["scroll-indicator"]}>
          EXPLORE REPORTS
          <FiArrowDown />
        </div>
      </div>
    </section>
  );
}

export default ReportsHeader;

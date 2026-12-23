import { FiArrowDown, FiRadio } from "react-icons/fi";
import styles from "./ArchiveHeader.module.css";
import React from "react";

function ArchiveHeader({
  number,
  category,
  eyebrow,
  title,
  description,
  features = [],
  sideLabel = [],
  bottomLabel,
  scrollLabel,
  icon: Icon = FiRadio,
}) {
  return (
    <section className={styles["archive-header"]}>
      <div className={styles["header-top"]}>
        <div className={styles["breadcrumb"]}>
          <span>ORBIT</span>
          <span className={styles["breadcrumb-divider"]}>/</span>
          <span>{category}</span>
        </div>
        <div className={styles["header-status"]}>
          <span className={styles["status-dot"]} />
          {category}
        </div>
      </div>
      <div className={styles["header-content"]}>
        <div className={styles["header-text"]}>
          <span className={styles["header-eyebrow"]}>
            <Icon />
            {eyebrow}
          </span>
          <h1 className={styles["header-title"]}>{title}</h1>
          <p className={styles["header-description"]}>{description}</p>
          {features.length > 0 && (
            <div className={styles["header-features"]}>
              {features.map((feature, index) => (
                <React.Fragment key={feature}>
                  {index > 0 && <span className={styles["feature-divider"]} />}

                  <div className={styles["feature-item"]}>
                    <span>{feature}</span>
                  </div>
                </React.Fragment>
              ))}
            </div>
          )}
        </div>
        <div className={styles["header-side"]}>
          <div className={styles["side-graphic"]}>
            <div className={styles["orbit-circle"]} />
            <div className={styles["orbit-circle-inner"]} />
            <div className={styles["orbit-planet"]} />
            <div className={styles["orbit-point"]} />
          </div>
          <span className={styles["side-number"]}>{number}</span>
          <span className={styles["side-label"]}>
            {sideLabel.map((label) => (
              <span key={label}>{label}</span>
            ))}
          </span>
        </div>
      </div>
      <div className={styles["header-bottom"]}>
        <div className={styles["bottom-label"]}>
          <span className={styles["bottom-dot"]} />
          {bottomLabel}
        </div>
        <div className={styles["scroll-indicator"]}>
          {scrollLabel}
          <FiArrowDown />
        </div>
      </div>
    </section>
  );
}

export default ArchiveHeader;

import SourceCard from "./SourceCard/SourceCard";
import styles from "./ExploreBySource.module.css";

function ExploreBySource({ sources = [] }) {
  if (!sources.length) return null;

  return (
    <section className={styles["explore-by-source"]}>
      <div className={styles["section-header"]}>
        <div className={styles["section-heading"]}>
          <span className={styles["section-eyebrow"]}>
            DISCOVER THE UNIVERSE
          </span>
          <h2 className={styles["section-title"]}>Explore by Source</h2>
          <p className={styles["section-description"]}>
            Discover the latest space stories from leading space agencies and
            trusted news publishers.
          </p>
        </div>
        <span className={styles["source-count"]}>{sources.length} SOURCES</span>
      </div>
      <div className={styles["sources-grid"]}>
        {sources.map((source) => (
          <SourceCard key={source.name} source={source} />
        ))}
      </div>
    </section>
  );
}

export default ExploreBySource;

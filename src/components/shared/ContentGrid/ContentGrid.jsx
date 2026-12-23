import styles from "./ContentGrid.module.css";

function ContentGrid({
  data = [],
  title,
  eyebrow,
  countLabel = "ITEMS",
  singularCountLabel,
  renderItem,
}) {
  if (!data.length) return null;

  return (
    <section className={styles["content-grid-section"]}>
      <div className={styles["grid-header"]}>
        <div className={styles["grid-heading"]}>
          <span className={styles["grid-eyebrow"]}>{eyebrow}</span>
          <h2 className={styles["grid-title"]}>{title}</h2>
        </div>
        <span className={styles["content-count"]}>
          {data.length}{" "}
          {data.length === 1 && singularCountLabel
            ? singularCountLabel
            : countLabel}
        </span>
      </div>
      <div className={styles["content-grid"]}>
        {data.map((item, index) => renderItem(item, index))}
      </div>
    </section>
  );
}

export default ContentGrid;

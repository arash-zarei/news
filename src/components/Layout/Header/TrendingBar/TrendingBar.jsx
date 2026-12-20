import styles from "./TrendingBar.module.css";

function TrendingBar({ topics, onTopicClick }) {
  return (
    <div className={styles["trending-bar"]}>
      <div className={styles["container"]}>
        <div className={styles["content"]}>
          <span className={styles["label"]}>
            <span className={styles["dot"]} />
            TRENDING
          </span>
          <div className={styles["list"]}>
            {topics.map((topic) => (
              <button
                type="button"
                key={topic}
                onClick={() => onTopicClick(topic)}
                className={styles["topic"]}
              >
                {topic}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default TrendingBar;

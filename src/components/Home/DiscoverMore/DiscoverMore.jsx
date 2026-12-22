import { FiArrowUpRight } from "react-icons/fi";
import TopicCard from "./TopicCard/TopicCard";
import styles from "./DiscoverMore.module.css";
import { topics } from "../../../constants/constants";

function DiscoverMore() {
  return (
    <section className={styles["discover-more"]}>
      <div className={styles["section-header"]}>
        <div className={styles["section-heading"]}>
          <span className={styles["section-eyebrow"]}>
            YOUR GATEWAY TO THE COSMOS
          </span>
          <h2 className={styles["section-title"]}>Discover More</h2>
          <p className={styles["section-description"]}>
            Explore the missions, organizations, and discoveries shaping the
            future of space exploration.
          </p>
        </div>
        <div className={styles["header-decoration"]}>
          <span>EXPLORE</span>
          <FiArrowUpRight />
        </div>
      </div>
      <div className={styles["topics-grid"]}>
        {topics.map((topic) => (
          <TopicCard key={topic.id} topic={topic} />
        ))}
      </div>
      <div className={styles["section-footer"]}>
        <span>THERE IS ALWAYS MORE TO EXPLORE.</span>
        <span className={styles["footer-line"]} />
        <span>ORBIT / DISCOVER</span>
      </div>
    </section>
  );
}

export default DiscoverMore;

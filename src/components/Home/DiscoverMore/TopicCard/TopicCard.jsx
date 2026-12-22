import { Link } from "react-router-dom";
import { FiArrowUpRight } from "react-icons/fi";
import styles from "./TopicCard.module.css";

function TopicCard({ topic }) {
  const { name, description, image, search, number } = topic;

  return (
    <Link
      to={`/search?q=${encodeURIComponent(search)}`}
      className={styles["topic-card"]}
    >
      <img
        src={image}
        alt={name}
        className={styles["topic-image"]}
        loading="lazy"
      />
      <div className={styles["topic-overlay"]} />
      <div className={styles["topic-top"]}>
        <span className={styles["topic-number"]}>{number}</span>
        <span className={styles["topic-arrow"]}>
          <FiArrowUpRight />
        </span>
      </div>
      <div className={styles["topic-content"]}>
        <span className={styles["topic-label"]}>EXPLORE TOPIC</span>
        <h3 className={styles["topic-title"]}>{name}</h3>
        <p className={styles["topic-description"]}>{description}</p>
      </div>
    </Link>
  );
}

export default TopicCard;

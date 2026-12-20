import { NavLink } from "react-router-dom";
import styles from "./MobileNavigation.module.css";
import { navigation } from "../../../../constants/constants";

function MobileNavigation({ isOpen, topics, onClose, onTopicClick }) {
  return (
    <div
      className={`${styles["navigation"]} ${isOpen ? styles["open"] : ""}`}
      aria-hidden={!isOpen}
      inert={!isOpen}
    >
      <nav aria-label="Mobile navigation">
        {navigation.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            onClick={onClose}
            className={({ isActive }) =>
              `${styles["link"]} ${isActive ? styles["active"] : ""}`
            }
          >
            {item.label}
          </NavLink>
        ))}
      </nav>
      <div className={styles["trending"]}>
        <span className={styles["trending-title"]}>TRENDING TOPICS</span>
        <div className={styles["trending-list"]}>
          {topics.map((topic) => (
            <button
              type="button"
              key={topic}
              onClick={() => onTopicClick(topic)}
            >
              {topic}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MobileNavigation;

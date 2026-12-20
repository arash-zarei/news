import { FiCalendar } from "react-icons/fi";
import styles from "./TopBar.module.css";

function TopBar() {
  return (
    <div className={styles["top-bar"]}>
      <div className={styles["container"]}>
        <p className={styles["message"]}>
          Explore the universe. Stay informed.
        </p>

        <div className={styles["info"]}>
          <FiCalendar />
          <span>Space News & Discoveries</span>
        </div>
      </div>
    </div>
  );
}

export default TopBar;

import { NavLink } from "react-router-dom";
import { GiOrbit } from "react-icons/gi";

import styles from "./Brand.module.css";

function Brand({ onClick }) {
  return (
    <NavLink
      to="/"
      className={styles["brand"]}
      onClick={onClick}
      aria-label="ORBIT Space News - Home"
    >
      <span className={styles["icon"]}>
        <GiOrbit />
      </span>

      <span className={styles["info"]}>
        <span className={styles["name"]}>ORBIT</span>
        <span className={styles["caption"]}>SPACE NEWS</span>
      </span>
    </NavLink>
  );
}

export default Brand;

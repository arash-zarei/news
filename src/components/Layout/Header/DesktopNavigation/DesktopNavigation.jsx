import { NavLink } from "react-router-dom";
import styles from "./DesktopNavigation.module.css";
import { navigation } from "../../../../constants/constants";

function DesktopNavigation({ onNavigate }) {
  return (
    <nav className={styles["navigation"]} aria-label="Main navigation">
      {navigation.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          end={item.path === "/"}
          onClick={onNavigate}
          className={({ isActive }) =>
            `${styles["link"]} ${isActive ? styles["active"] : ""}`
          }
        >
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}

export default DesktopNavigation;

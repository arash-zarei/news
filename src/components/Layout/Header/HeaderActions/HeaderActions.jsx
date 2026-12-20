import { FiMenu, FiSearch, FiX } from "react-icons/fi";

import styles from "./HeaderActions.module.css";

function HeaderActions({
  isSearchOpen,
  isMenuOpen,
  onToggleSearch,
  onToggleMenu,
}) {
  return (
    <div className={styles["actions"]}>
      <button
        type="button"
        className={styles["search-button"]}
        onClick={onToggleSearch}
        aria-label={isSearchOpen ? "Close search" : "Open search"}
        aria-expanded={isSearchOpen}
      >
        {isSearchOpen ? <FiX /> : <FiSearch />}
        <span>Search</span>
      </button>
      <button
        type="button"
        className={styles["menu-button"]}
        onClick={onToggleMenu}
        aria-label={
          isMenuOpen ? "Close navigation menu" : "Open navigation menu"
        }
        aria-expanded={isMenuOpen}
      >
        {isMenuOpen ? <FiX /> : <FiMenu />}
      </button>
    </div>
  );
}

export default HeaderActions;

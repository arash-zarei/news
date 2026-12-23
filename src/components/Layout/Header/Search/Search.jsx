import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { FiArrowRight, FiSearch } from "react-icons/fi";

import styles from "./Search.module.css";

function Search({ onClose }) {
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const searchHandler = (event) => {
    event.preventDefault();
    const query = search.trim();
    if (!query) return;
    navigate(`/search?q=${encodeURIComponent(query)}`);
    setSearch("");
    onClose?.();
  };

  return (
    <div className={styles["search-panel"]}>
      <div className={styles["container"]}>
        <form className={styles["search-form"]} onSubmit={searchHandler}>
          <FiSearch className={styles["search-icon"]} />
          <input
            type="search"
            aria-label="Search space news"
            placeholder="Search space news, missions, agencies..."
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            autoFocus
          />
          <button
            type="submit"
            className={styles["search-submit"]}
            disabled={!search.trim()}
          >
            Search
            <FiArrowRight />
          </button>
        </form>
        <p className={styles["search-hint"]}>
          Try searching for NASA, SpaceX, Mars or Artemis.
        </p>
      </div>
    </div>
  );
}

export default Search;

import { FiSearch, FiSliders, FiX, FiChevronDown } from "react-icons/fi";
import styles from "./ReportsToolbar.module.css";

function ReportsToolbar({ search, onSearch, ordering, onOrderingChange }) {
  const clearFilters = () => {
    onSearch("");
    onOrderingChange("-published_at");
  };

  const hasActiveFilters = search.trim() !== "" || ordering !== "-published_at";

  return (
    <section className={styles["reports-toolbar"]}>
      <div className={styles["toolbar-top"]}>
        <div className={styles["toolbar-heading"]}>
          <div className={styles["toolbar-icon"]}>
            <FiSliders />
          </div>
          <div>
            <h2 className={styles["toolbar-title"]}>Explore Reports</h2>
            <p className={styles["toolbar-description"]}>
              Search mission reports, research, and official updates.
            </p>
          </div>
        </div>
        {hasActiveFilters && (
          <button
            type="button"
            className={styles["clear-filters"]}
            onClick={clearFilters}
          >
            <FiX />
            Clear Filters
          </button>
        )}
      </div>
      <div className={styles["toolbar-controls"]}>
        <div className={styles["search-wrapper"]}>
          <FiSearch className={styles["search-icon"]} />
          <input
            type="search"
            value={search}
            onChange={(event) => onSearch(event.target.value)}
            placeholder="Search reports, missions, discoveries..."
            aria-label="Search reports"
          />
          {search && (
            <button
              type="button"
              className={styles["clear-search"]}
              onClick={() => onSearch("")}
              aria-label="Clear search"
            >
              <FiX />
            </button>
          )}
        </div>
        <div className={styles["select-wrapper"]}>
          {/* <label htmlFor="reports-ordering">SORT BY</label> */}
          <div className={styles["select-control"]}>
            <select
              id="reports-ordering"
              value={ordering}
              onChange={(event) => onOrderingChange(event.target.value)}
            >
              <option value="-published_at">Newest First</option>
              <option value="published_at">Oldest First</option>
            </select>
            <FiChevronDown />
          </div>
        </div>
      </div>
      {hasActiveFilters && (
        <div className={styles["active-filters"]}>
          <span>ACTIVE FILTERS</span>
          {search.trim() && (
            <button
              type="button"
              className={styles["filter-tag"]}
              onClick={() => onSearch("")}
            >
              Search: {search}
              <FiX />
            </button>
          )}
          {ordering !== "-published_at" && (
            <button
              type="button"
              className={styles["filter-tag"]}
              onClick={() => onOrderingChange("-published_at")}
            >
              Oldest First
              <FiX />
            </button>
          )}
        </div>
      )}
    </section>
  );
}

export default ReportsToolbar;

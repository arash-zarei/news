import { FiSearch, FiSliders, FiX } from "react-icons/fi";

import styles from "./ArchiveToolbar.module.css";

function ArchiveToolbar({
  search,
  onSearch,
  ordering,
  onOrderingChange,
  showSourceFilter = false,
  selectedSource = "all",
  onSourceChange,
}) {
  return (
    <section className={styles["archive-toolbar"]}>
      <div className={styles["toolbar-search"]}>
        <FiSearch className={styles["search-icon"]} />
        <input
          type="search"
          placeholder="Search..."
          value={search}
          onChange={(event) => onSearch(event.target.value)}
          aria-label="Search content"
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
      {showSourceFilter && (
        <div className={styles["toolbar-filter"]}>
          <FiSliders />
          <select
            value={selectedSource}
            onChange={(event) => onSourceChange(event.target.value)}
            aria-label="Filter by news source"
          >
            <option value="all">All Sources</option>
          </select>
        </div>
      )}
      <div className={styles["toolbar-sort"]}>
        <span>Sort by:</span>
        <select
          value={ordering}
          onChange={(event) => onOrderingChange(event.target.value)}
          aria-label="Sort content"
        >
          <option value="-published_at">Newest First</option>
          <option value="published_at">Oldest First</option>
        </select>
      </div>
    </section>
  );
}

export default ArchiveToolbar;

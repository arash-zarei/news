import { FiSearch, FiSliders, FiX, FiChevronDown } from "react-icons/fi";
import styles from "./ArticlesToolbar.module.css";
import { sources } from "../../../constants/constants";

function ArticlesToolbar({
  search,
  onSearch,
  selectedSource,
  onSourceChange,
  ordering,
  onOrderingChange,
}) {
  const clearFilters = () => {
    onSearch("");
    onSourceChange("all");
    onOrderingChange("-published_at");
  };

  const hasActiveFilters = search.trim() !== "" || selectedSource !== "all";

  return (
    <section className={styles["articles-toolbar"]}>
      <div className={styles["toolbar-top"]}>
        <div className={styles["toolbar-heading"]}>
          <div className={styles["toolbar-icon"]}>
            <FiSliders />
          </div>
          <div>
            <h2 className={styles["toolbar-title"]}>Explore Articles</h2>
            <p className={styles["toolbar-description"]}>
              Find the stories that matter to you.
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
            placeholder="Search articles, missions, topics..."
            aria-label="Search articles"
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
          {/* <label htmlFor="article-source">SOURCE</label> */}
          <div className={styles["select-control"]}>
            <select
              id="article-source"
              value={selectedSource}
              onChange={(event) => onSourceChange(event.target.value)}
            >
              <option value="all">All Sources</option>
              {sources.map((source) => (
                <option key={source} value={source}>
                  {source}
                </option>
              ))}
            </select>
            <FiChevronDown />
          </div>
        </div>
        <div className={styles["select-wrapper"]}>
          {/* <label htmlFor="article-ordering">SORT BY</label> */}
          <div className={styles["select-control"]}>
            <select
              id="article-ordering"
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
              onClick={() => onSearch("")}
              className={styles["filter-tag"]}
            >
              Search: {search}
              <FiX />
            </button>
          )}
          {selectedSource !== "all" && (
            <button
              type="button"
              onClick={() => onSourceChange("all")}
              className={styles["filter-tag"]}
            >
              {selectedSource}
              <FiX />
            </button>
          )}
        </div>
      )}
    </section>
  );
}

export default ArticlesToolbar;

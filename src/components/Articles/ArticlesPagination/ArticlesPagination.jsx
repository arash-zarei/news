import {
  FiChevronLeft,
  FiChevronRight,
  FiChevronsLeft,
  FiChevronsRight,
} from "react-icons/fi";
import styles from "./ArticlesPagination.module.css";

function ArticlesPagination({ currentPage, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;

  const getVisiblePages = () => {
    const pages = [];
    const maxVisiblePages = 5;

    let startPage = Math.max(1, currentPage - 2);
    let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

    if (endPage - startPage + 1 < maxVisiblePages) {
      startPage = Math.max(1, endPage - maxVisiblePages + 1);
    }

    for (let page = startPage; page <= endPage; page++) {
      pages.push(page);
    }

    return pages;
  };

  const visiblePages = getVisiblePages();

  return (
    <nav className={styles["pagination"]} aria-label="Articles pagination">
      <div className={styles["pagination-info"]}>
        <span className={styles["info-label"]}>PAGE</span>
        <span className={styles["current-page"]}>
          {String(currentPage).padStart(2, "0")}
        </span>
        <span className={styles["page-divider"]}>/</span>
        <span className={styles["total-pages"]}>
          {String(totalPages).padStart(2, "0")}
        </span>
      </div>
      <div className={styles["pagination-controls"]}>
        <button
          type="button"
          className={styles["pagination-button"]}
          onClick={() => onPageChange(1)}
          disabled={currentPage === 1}
          aria-label="Go to first page"
        >
          <FiChevronsLeft />
        </button>
        <button
          type="button"
          className={styles["pagination-button"]}
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label="Go to previous page"
        >
          <FiChevronLeft />
        </button>
        <div className={styles["page-numbers"]}>
          {visiblePages.map((page) => (
            <button
              key={page}
              type="button"
              className={`${styles["page-number"]} ${
                currentPage === page ? styles["active"] : ""
              }`}
              onClick={() => onPageChange(page)}
              aria-label={`Go to page ${page}`}
              aria-current={currentPage === page ? "page" : undefined}
            >
              {page}
            </button>
          ))}
        </div>
        <button
          type="button"
          className={styles["pagination-button"]}
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label="Go to next page"
        >
          <FiChevronRight />
        </button>
        <button
          type="button"
          className={styles["pagination-button"]}
          onClick={() => onPageChange(totalPages)}
          disabled={currentPage === totalPages}
          aria-label="Go to last page"
        >
          <FiChevronsRight />
        </button>
      </div>
      <span className={styles["pagination-caption"]}>EXPLORE THE ARCHIVE</span>
    </nav>
  );
}

export default ArticlesPagination;

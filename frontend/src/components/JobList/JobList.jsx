
import {
  RefreshCw,
  SearchX,
  SlidersHorizontal,
  Sparkles,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import JobCard from "../JobCard/JobCard";
import styles from "./JobList.module.scss";

const PAGE_SIZE = 8;
const VISIBLE_PAGE_COUNT = 5;

export default function JobList({
  jobs = [],
  totalJobs = 0,
  totalPages = 0,
  currentPage = 1,
  onPageChange,
  loading = false,
  error = "",
  onRetry,
  searchQuery = "",
  city = "",
  onClearFilters,
}) {
  // Calculate the current result range.
  const startIndex = (currentPage - 1) * PAGE_SIZE;

  const endIndex = Math.min(
    startIndex + jobs.length,
    totalJobs
  );

  // Calculate visible pagination numbers.
  const startPage = Math.max(
    1,
    Math.min(
      currentPage - Math.floor(VISIBLE_PAGE_COUNT / 2),
      totalPages - VISIBLE_PAGE_COUNT + 1
    )
  );

  const endPage = Math.min(
    totalPages,
    startPage + VISIBLE_PAGE_COUNT - 1
  );

  const pageNumbers = Array.from(
    { length: Math.max(0, endPage - startPage + 1) },
    (_, index) => startPage + index
  );

  // Navigate to another page.
  const goToPage = (page) => {
    if (
      !Number.isInteger(page) ||
      page < 1 ||
      page > totalPages ||
      page === currentPage ||
      loading ||
      !onPageChange
    ) {
      return;
    }

    onPageChange(page);

    document.getElementById("jobs")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const hasSearchFilters = Boolean(searchQuery || city);

  return (
    <section className={styles.section} id="jobs">
      <div className={styles.heading}>
        <div>
          <span className={styles.label}>START EXPLORING</span>
          <h2>Find your first opportunity</h2>
          <p>Discover roles that match your ambitions.</p>
        </div>

        {!loading && !error && (
          <span className={styles.count}>
            {totalJobs} jobs found
          </span>
        )}
      </div>

      {/* Loading state */}
      {loading && (
        <div className={styles.status} role="status" aria-live="polite">
          <div className={styles.spinner} />
          <p>Finding opportunities for you...</p>
        </div>
      )}

      {/* Error state */}
      {!loading && error && (
        <div className={styles.status} role="alert">
          <h3>Something went wrong</h3>
          <p>{error}</p>

          <button
            type="button"
            onClick={onRetry}
            disabled={!onRetry}
          >
            <RefreshCw size={16} />
            Try again
          </button>
        </div>
      )}

      {/* Empty state */}
      {!loading && !error && jobs.length === 0 && (
        <div className={styles.empty}>
          <div className={styles.emptyIcon}>
            <SearchX size={32} />
          </div>

          <h3>No matching jobs found</h3>

          <p>
            {hasSearchFilters
              ? "We couldn't find opportunities matching your search. Try a different role or location."
              : "There are no jobs available right now. Please check again later."}
          </p>

          {hasSearchFilters && (
            <div className={styles.searchDetails}>
              {searchQuery && (
                <span>Role: {searchQuery}</span>
              )}

              {city && (
                <span>Location: {city}</span>
              )}
            </div>
          )}

          {onClearFilters && (
            <button
              type="button"
              className={styles.clearButton}
              onClick={onClearFilters}
            >
              <SlidersHorizontal size={16} />
              Clear all filters
            </button>
          )}

          <div className={styles.suggestions}>
            <Sparkles size={16} />
            <span>Try popular searches:</span>

            <div>
              <span>Software Engineer</span>
              <span>Data Analyst</span>
              <span>Internship</span>
            </div>
          </div>
        </div>
      )}

      {/* Job results */}
      {!loading && !error && jobs.length > 0 && (
        <>
          <div className={styles.resultsInfo} aria-live="polite">
            Showing{" "}
            <strong>{startIndex + 1}</strong>–
            <strong>{endIndex}</strong>
            {" "}of <strong>{totalJobs}</strong> jobs
          </div>

          <div className={styles.grid}>
            {jobs.map((job) => (
              <JobCard key={job.id} job={job} />
            ))}
          </div>

          {/* Server-side pagination */}
          {totalPages > 1 && (
            <nav
              className={styles.pagination}
              aria-label="Job result pages"
            >
              <button
                type="button"
                className={styles.pageButton}
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage <= 1 || loading}
                aria-label="Go to previous page"
              >
                <ChevronLeft size={17} />
                <span>Previous</span>
              </button>

              <div className={styles.pageNumbers}>
                {pageNumbers.map((page) => (
                  <button
                    type="button"
                    key={page}
                    className={`${styles.pageNumber} ${
                      currentPage === page
                        ? styles.activePage
                        : ""
                    }`}
                    onClick={() => goToPage(page)}
                    disabled={loading}
                    aria-label={`Go to page ${page}`}
                    aria-current={
                      currentPage === page ? "page" : undefined
                    }
                  >
                    {page}
                  </button>
                ))}
              </div>

              <button
                type="button"
                className={styles.pageButton}
                onClick={() => goToPage(currentPage + 1)}
                disabled={
                  currentPage >= totalPages || loading
                }
                aria-label="Go to next page"
              >
                <span>Next</span>
                <ChevronRight size={17} />
              </button>
            </nav>
          )}
        </>
      )}
    </section>
  );
}

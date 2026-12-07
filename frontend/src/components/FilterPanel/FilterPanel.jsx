
import { SlidersHorizontal, RotateCcw } from "lucide-react";

import styles from "./FilterPanel.module.scss";

export default function FilterPanel({
  experience = "",
  setExperience,
  fresherOnly = true,
  setFresherOnly,
  resetFilters,
}) {
  const handleExperienceChange = (event) => {
    setExperience?.(event.target.value);
  };

  const handleFresherChange = (event) => {
    setFresherOnly?.(event.target.checked);
  };

  const handleReset = () => {
    resetFilters?.();
  };

  return (
    <section
      className={styles.filters}
      aria-label="Job filters"
    >
      <div className={styles.heading}>
        <SlidersHorizontal size={19} aria-hidden="true" />
        <span>Refine your search</span>
      </div>

      <div className={styles.controls}>
        <select
          value={experience}
          onChange={handleExperienceChange}
          aria-label="Filter by experience"
        >
          <option value="">All Experience</option>
          <option value="entry-level">Entry Level</option>
          <option value="0-1">0–1 Years</option>
          <option value="0-2">0–2 Years</option>
          <option value="1-3">1–3 Years</option>
        </select>

        <label className={styles.toggle}>
          <input
            type="checkbox"
            checked={fresherOnly}
            onChange={handleFresherChange}
          />

          <span>Freshers only</span>
        </label>

        <button
          type="button"
          onClick={handleReset}
          disabled={!resetFilters}
          aria-label="Reset all job filters"
        >
          <RotateCcw size={15} aria-hidden="true" />
          Reset Filters
        </button>
      </div>
    </section>
  );
}

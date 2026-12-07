
import {
  MapPin,
  BriefcaseBusiness,
  Clock,
  ArrowUpRight,
} from "lucide-react";

import styles from "./JobCard.module.scss";

// Allow only safe HTTP and HTTPS application links.
// Fictional example.com links are intentionally preserved.
const getSafeApplyUrl = (url) => {
  if (typeof url !== "string" || !url.trim()) {
    return null;
  }

  try {
    const parsedUrl = new URL(url.trim());

    if (
      parsedUrl.protocol === "http:" ||
      parsedUrl.protocol === "https:"
    ) {
      return parsedUrl.href;
    }

    return null;
  } catch {
    return null;
  }
};

export default function JobCard({ job }) {
  const experience = (job.experience || "").toLowerCase().trim();

  // Show badge for internships and explicitly
  // entry-level / 0-1 year experience opportunities.
  const isFresherFriendly =
    experience.includes("internship") ||
    experience.includes("fresher") ||
    experience.includes("entry-level") ||
    experience.includes("entry level") ||
    /^0\s*[-–]\s*1(\s*years?)?$/.test(experience) ||
    /^0\s*years?$/.test(experience);

  const applyUrl = getSafeApplyUrl(job.url);

  return (
    <article className={styles.card}>
      <div className={styles.top}>
        <div className={styles.companyIcon} aria-hidden="true">
          {job.company?.charAt(0)?.toUpperCase() || "J"}
        </div>

        {isFresherFriendly && (
          <span className={styles.badge}>
            Fresher Friendly
          </span>
        )}
      </div>

      <h3>{job.title || "Untitled Position"}</h3>

      <p className={styles.company}>
        {job.company || "Company not specified"}
      </p>

      <div className={styles.details}>
        <span>
          <MapPin size={15} aria-hidden="true" />
          {job.city || "Location not specified"}
        </span>

        <span>
          <BriefcaseBusiness size={15} aria-hidden="true" />
          {job.experience || "Experience not specified"}
        </span>
      </div>

      <div className={styles.bottom}>
        <span className={styles.date}>
          <Clock size={14} aria-hidden="true" />
          {job.posted_on || "Date not available"}
        </span>

        {applyUrl ? (
          <a
            href={applyUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Apply for ${job.title || "this job"} at ${job.company || "this company"}`}
          >
            Apply Now
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        ) : (
          <span className={styles.noLink}>
            Apply link unavailable
          </span>
        )}
      </div>
    </article>
  );
}

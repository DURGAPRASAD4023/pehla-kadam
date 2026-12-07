
import { useState, useMemo, useEffect, useRef } from "react";
import {
  Search,
  MapPin,
  ArrowRight,
  BriefcaseBusiness,
  X,
} from "lucide-react";

import styles from "./SearchBar.module.scss";

const JOB_ROLES = [
  "Software Engineer",
  "Software Engineer Intern",
  "Frontend Developer",
  "Backend Engineer",
  "Data Analyst",
  "Senior Software Engineer",
  "Business Development Associate",
  "Associate Product Manager",
  "Graphic Designer Intern",
  "Marketing Intern",
  "Sales Executive",
];

const CITIES = [
  "Hyderabad",
  "Bengaluru",
  "Pune",
  "Mumbai",
  "Gurugram",
  "New Delhi",
  "Remote",
];

export default function SearchBar({ onSearch }) {
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("");

  const [activeDropdown, setActiveDropdown] = useState("");
  const [activeIndex, setActiveIndex] = useState(-1);

  const searchRef = useRef(null);

  const roleSuggestions = useMemo(() => {
    if (!query.trim()) return [];

    return JOB_ROLES.filter((role) =>
      role.toLowerCase().includes(query.trim().toLowerCase())
    ).slice(0, 6);
  }, [query]);

  const citySuggestions = useMemo(() => {
    if (!city.trim()) return [];

    return CITIES.filter((location) =>
      location.toLowerCase().includes(city.trim().toLowerCase())
    ).slice(0, 6);
  }, [city]);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        searchRef.current &&
        !searchRef.current.contains(event.target)
      ) {
        setActiveDropdown("");
        setActiveIndex(-1);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  const handleSubmit = (event) => {
    event.preventDefault();

    setActiveDropdown("");
    setActiveIndex(-1);

    onSearch(query.trim(), city.trim());
  };

  const selectRole = (role) => {
    setQuery(role);
    setActiveDropdown("");
    setActiveIndex(-1);
  };

  const selectCity = (location) => {
    setCity(location);
    setActiveDropdown("");
    setActiveIndex(-1);
  };

  const handleRoleKeyDown = (event) => {
    if (event.key === "Escape") {
      setActiveDropdown("");
      setActiveIndex(-1);
      return;
    }

    if (!roleSuggestions.length) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveDropdown("role");

      setActiveIndex((previous) =>
        previous >= roleSuggestions.length - 1 ? 0 : previous + 1
      );
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveDropdown("role");

      setActiveIndex((previous) =>
        previous <= 0 ? roleSuggestions.length - 1 : previous - 1
      );
    }

    if (
      event.key === "Enter" &&
      activeDropdown === "role" &&
      activeIndex >= 0
    ) {
      event.preventDefault();
      selectRole(roleSuggestions[activeIndex]);
    }
  };

  const handleCityKeyDown = (event) => {
    if (event.key === "Escape") {
      setActiveDropdown("");
      setActiveIndex(-1);
      return;
    }

    if (!citySuggestions.length) return;

    if (event.key === "ArrowDown") {
      event.preventDefault();
      setActiveDropdown("city");

      setActiveIndex((previous) =>
        previous >= citySuggestions.length - 1 ? 0 : previous + 1
      );
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      setActiveDropdown("city");

      setActiveIndex((previous) =>
        previous <= 0 ? citySuggestions.length - 1 : previous - 1
      );
    }

    if (
      event.key === "Enter" &&
      activeDropdown === "city" &&
      activeIndex >= 0
    ) {
      event.preventDefault();
      selectCity(citySuggestions[activeIndex]);
    }
  };

  const clearSearch = () => {
    setQuery("");
    setCity("");
    setActiveDropdown("");
    setActiveIndex(-1);
    onSearch("", "");
  };

  return (
    <section className={styles.hero}>
      <div className={styles.content}>
        <span className={styles.eyebrow}>
          ✦ YOUR CAREER STARTS HERE
        </span>

        <h1>
          Your first job.
          <br />
          <span>Your next big step.</span>
        </h1>

        <p>
          Discover fresher-friendly opportunities and take
          the first step towards building your dream career.
        </p>

        <form
          ref={searchRef}
          className={styles.searchBox}
          onSubmit={handleSubmit}
        >
          {/* Job role search */}
          <div className={styles.fieldWrapper}>
            <div className={styles.field}>
              <Search size={20} aria-hidden="true" />

              <input
                id="job-role-search"
                value={query}
                onChange={(event) => {
                  setQuery(event.target.value);
                  setActiveDropdown("role");
                  setActiveIndex(-1);
                }}
                onFocus={() => {
                  setActiveDropdown("role");
                  setActiveIndex(-1);
                }}
                onKeyDown={handleRoleKeyDown}
                placeholder="Job title or keywords"
                aria-label="Search jobs"
                autoComplete="off"
                role="combobox"
                aria-autocomplete="list"
                aria-controls="job-role-suggestions"
                aria-expanded={
                  activeDropdown === "role" &&
                  roleSuggestions.length > 0
                }
                aria-activedescendant={
                  activeDropdown === "role" && activeIndex >= 0
                    ? `job-role-option-${activeIndex}`
                    : undefined
                }
              />

              {query && (
                <button
                  type="button"
                  className={styles.clearButton}
                  onClick={() => {
                    setQuery("");
                    setActiveIndex(-1);
                  }}
                  aria-label="Clear job search"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            {activeDropdown === "role" && roleSuggestions.length > 0 && (
              <div
                className={styles.suggestions}
                id="job-role-suggestions"
                role="listbox"
                aria-label="Suggested job roles"
              >
                <span className={styles.suggestionLabel}>
                  SUGGESTED JOB ROLES
                </span>

                {roleSuggestions.map((role, index) => (
                  <button
                    type="button"
                    id={`job-role-option-${index}`}
                    role="option"
                    aria-selected={activeIndex === index}
                    key={role}
                    className={`${styles.suggestionItem} ${
                      activeIndex === index ? styles.selected : ""
                    }`}
                    onMouseDown={(event) => event.preventDefault()}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => selectRole(role)}
                  >
                    <BriefcaseBusiness size={17} aria-hidden="true" />
                    <span>{role}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Location search */}
          <div className={styles.fieldWrapper}>
            <div className={styles.field}>
              <MapPin size={20} aria-hidden="true" />

              <input
                id="city-search"
                value={city}
                onChange={(event) => {
                  setCity(event.target.value);
                  setActiveDropdown("city");
                  setActiveIndex(-1);
                }}
                onFocus={() => {
                  setActiveDropdown("city");
                  setActiveIndex(-1);
                }}
                onKeyDown={handleCityKeyDown}
                placeholder="Enter city"
                aria-label="Search by city"
                autoComplete="off"
                role="combobox"
                aria-autocomplete="list"
                aria-controls="city-suggestions"
                aria-expanded={
                  activeDropdown === "city" &&
                  citySuggestions.length > 0
                }
                aria-activedescendant={
                  activeDropdown === "city" && activeIndex >= 0
                    ? `city-option-${activeIndex}`
                    : undefined
                }
              />

              {city && (
                <button
                  type="button"
                  className={styles.clearButton}
                  onClick={() => {
                    setCity("");
                    setActiveIndex(-1);
                  }}
                  aria-label="Clear location"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            {activeDropdown === "city" && citySuggestions.length > 0 && (
              <div
                className={styles.suggestions}
                id="city-suggestions"
                role="listbox"
                aria-label="Suggested locations"
              >
                <span className={styles.suggestionLabel}>
                  SUGGESTED LOCATIONS
                </span>

                {citySuggestions.map((location, index) => (
                  <button
                    type="button"
                    id={`city-option-${index}`}
                    role="option"
                    aria-selected={activeIndex === index}
                    key={location}
                    className={`${styles.suggestionItem} ${
                      activeIndex === index ? styles.selected : ""
                    }`}
                    onMouseDown={(event) => event.preventDefault()}
                    onMouseEnter={() => setActiveIndex(index)}
                    onClick={() => selectCity(location)}
                  >
                    <MapPin size={17} aria-hidden="true" />
                    <span>{location}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          <button type="submit" className={styles.searchButton}>
            Search Jobs <ArrowRight size={17} aria-hidden="true" />
          </button>

          {(query || city) && (
            <button
              type="button"
              className={styles.resetButton}
              onClick={clearSearch}
            >
              Clear
            </button>
          )}
        </form>

        <div className={styles.note}>
          <span>✓</span> Opportunities for freshers and beginners
        </div>
      </div>
    </section>
  );
}
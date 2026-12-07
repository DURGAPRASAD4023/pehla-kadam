
import { useEffect, useState } from "react";
import axios from "axios";

import Navbar from "./components/Navbar/Navbar";
import SearchBar from "./components/SearchBar/SearchBar";
import FilterPanel from "./components/FilterPanel/FilterPanel";
import JobList from "./components/JobList/JobList";
import styles from "./App.module.scss";

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000"
).replace(/\/+$/, "");

const API_URL = `${API_BASE_URL}/jobs`;
const PAGE_SIZE = 8;

export default function App() {
  const [jobs, setJobs] = useState([]);
  const [totalJobs, setTotalJobs] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Search and filter states
  const [searchQuery, setSearchQuery] = useState("");
  const [city, setCity] = useState("");
  const [experience, setExperience] = useState("");
  const [fresherOnly, setFresherOnly] = useState(true);

  // Server-side pagination
  const [currentPage, setCurrentPage] = useState(1);

  // Used to retry API requests
  const [refreshKey, setRefreshKey] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const fetchJobs = async () => {
      try {
        setLoading(true);
        setError("");

        const response = await axios.get(API_URL, {
          params: {
            q: searchQuery || undefined,
            city: city || undefined,
            experience: experience || undefined,
            fresher_only: fresherOnly,
            page: currentPage,
            limit: PAGE_SIZE,
          },
          signal: controller.signal,
          timeout: 10000,
        });

        const data = response.data;

        // Validate the expected API response structure.
        if (
          !data ||
          !Array.isArray(data.items) ||
          typeof data.total !== "number" ||
          typeof data.total_pages !== "number" ||
          typeof data.page !== "number" ||
          typeof data.limit !== "number"
        ) {
          throw new Error(
            "Invalid response received from the server."
          );
        }

        setJobs(data.items);
        setTotalJobs(data.total);
        setTotalPages(data.total_pages);
      } catch (err) {
        if (
          err.code !== "ERR_CANCELED" &&
          !controller.signal.aborted
        ) {
          setJobs([]);
          setTotalJobs(0);
          setTotalPages(0);

          const serverError = err.response?.data?.detail;

          setError(
            typeof serverError === "string"
              ? serverError
              : Array.isArray(serverError)
                ? serverError
                    .map((item) => item.msg || "Invalid request")
                    .join(", ")
                : err.message ||
                  "Unable to load jobs. Please try again."
          );
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchJobs();

    return () => {
      controller.abort();
    };
  }, [
    searchQuery,
    city,
    experience,
    fresherOnly,
    currentPage,
    refreshKey,
  ]);

  // Search handler
  const handleSearch = (query, selectedCity) => {
    setSearchQuery(query);
    setCity(selectedCity);
    setCurrentPage(1);
  };

  // Reset all filters
  const resetFilters = () => {
    setSearchQuery("");
    setCity("");
    setExperience("");
    setFresherOnly(true);
    setCurrentPage(1);
  };

  // Retry API request
  const handleRetry = () => {
    setRefreshKey((previousKey) => previousKey + 1);
  };

  // Handle pagination
  const handlePageChange = (page) => {
    if (
      Number.isInteger(page) &&
      page >= 1 &&
      page <= totalPages &&
      page !== currentPage
    ) {
      setCurrentPage(page);
    }
  };

  return (
    <div className={styles.app}>
      <Navbar />

      <main>
        <SearchBar onSearch={handleSearch} />

        <FilterPanel
          experience={experience}
          setExperience={(value) => {
            setExperience(value);
            setCurrentPage(1);
          }}
          fresherOnly={fresherOnly}
          setFresherOnly={(value) => {
            setFresherOnly(value);
            setCurrentPage(1);
          }}
          resetFilters={resetFilters}
        />

        <JobList
          jobs={jobs}
          totalJobs={totalJobs}
          totalPages={totalPages}
          currentPage={currentPage}
          onPageChange={handlePageChange}
          loading={loading}
          error={error}
          onRetry={handleRetry}
          searchQuery={searchQuery}
          city={city}
          onClearFilters={resetFilters}
        />
      </main>

      <footer className={styles.footer} id="about">
        <strong>
          Pehla <span>Kadam</span>
        </strong>

        <p>Discover. Explore. Get Hired.</p>

        <small>
          © 2026 Pehla Kadam. All rights reserved.
        </small>
      </footer>
    </div>
  );
}

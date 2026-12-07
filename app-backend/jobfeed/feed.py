
"""Tiny job feed for freshers. Read data/jobs.json, clean it, and filter it."""

import json
import re

CITY_ALIASES = {
    "bangalore": "Bengaluru",
    "gurgaon": "Gurugram",
    "delhi": "New Delhi",
    "navi mumbai": "Mumbai",
}


def load(path="data/jobs.json"):
    """Load job postings from a JSON file."""
    with open(path, encoding="utf-8") as f:
        return json.load(f)


def normalize_city(city):
    """Normalize city names regardless of capitalization."""
    cleaned_city = city.strip()
    return CITY_ALIASES.get(
        cleaned_city.casefold(),
        cleaned_city.title()
    )


def min_years(experience):
    """Return the smallest number of years a post accepts."""
    text = experience.lower()

    if "fresher" in text or "intern" in text:
        return 0

    numbers = re.findall(r"\d+", text)
    return min(map(int, numbers)) if numbers else None


def is_fresher(job):
    """A post is for freshers if it accepts 0 or 1 years."""
    years = min_years(job["experience"])
    return years is not None and years <= 1


def dedupe(jobs):
    """Remove duplicates using company, title and city."""
    seen = set()
    unique_jobs = []

    for job in jobs:
        key = (
            job["company"].strip().casefold(),
            job["title"].strip().casefold(),
            normalize_city(job["city"]).casefold(),
        )

        if key not in seen:
            seen.add(key)
            unique_jobs.append(job)

    return unique_jobs


def fresher_feed(jobs):
    """Return unique fresher-eligible jobs with normalized cities."""
    return [
        dict(job, city=normalize_city(job["city"]))
        for job in dedupe(jobs)
        if is_fresher(job)
    ]


def search(jobs, city=None, role_contains=None, fresher_only=True):
    """
    Search jobs by city and role.

    By default, only fresher-eligible jobs are returned.
    Results are sorted by newest posting first.
    """

    if fresher_only:
        results = fresher_feed(jobs)
    else:
        results = [
            dict(job, city=normalize_city(job["city"]))
            for job in dedupe(jobs)
        ]

    # City filter
    if city:
        target_city = normalize_city(city).casefold()

        results = [
            job for job in results
            if job["city"].casefold() == target_city
        ]

    # Job title search
    if role_contains:
        query = role_contains.strip().casefold()

        results = [
            job for job in results
            if query in job["title"].casefold()
        ]

    # Newest jobs first
    results.sort(
        key=lambda job: job.get("posted_on", ""),
        reverse=True
    )

    return results


def get_experience_category(experience):
    """Convert experience descriptions into standard categories."""

    text = experience.strip().lower()

    if "fresher" in text or "intern" in text:
        return "entry-level"

    numbers = re.findall(r"\d+", text)

    if len(numbers) >= 2:
        return f"{numbers[0]}-{numbers[1]}"

    if len(numbers) == 1:
        return f"{numbers[0]}-{numbers[0]}"

    return None


def filter_by_experience(jobs, experience_range=None):
    """
    Filter jobs by experience category.

    Supported categories:
    entry-level, 0-1, 0-2, 1-3
    """

    if not experience_range or experience_range.lower() == "all":
        return jobs

    selected_range = experience_range.strip().lower()

    allowed_ranges = {
        "entry-level",
        "0-1",
        "0-2",
        "1-3",
    }

    if selected_range not in allowed_ranges:
        raise ValueError(
            "Unsupported experience range. "
            "Use entry-level, 0-1, 0-2 or 1-3."
        )

    return [
        job for job in jobs
        if get_experience_category(job["experience"])
        == selected_range
    ]

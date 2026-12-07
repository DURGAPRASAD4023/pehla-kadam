
"""FastAPI application for the Pehla Kadam fresher job feed."""

import os
from math import ceil
from pathlib import Path
from typing import Optional

from fastapi import FastAPI, Query, HTTPException
from fastapi.middleware.cors import CORSMiddleware

from jobfeed.feed import load, search, filter_by_experience

BASE_DIR = Path(__file__).resolve().parent
JOBS_FILE = BASE_DIR / "data" / "jobs.json"

DEFAULT_PAGE_SIZE = 8
MAX_PAGE_SIZE = 50

app = FastAPI(
    title="Pehla Kadam Job Feed API",
    description="Search and filter fictional job postings.",
    version="1.3.0",
)

# Configure frontend origins through CORS_ORIGINS.
default_origins = (
    "http://localhost:5173,"
    "http://127.0.0.1:5173"
)

allowed_origins = [
    origin.strip()
    for origin in os.getenv(
        "CORS_ORIGINS",
        default_origins,
    ).split(",")
    if origin.strip()
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=allowed_origins,
    allow_methods=["GET"],
    allow_headers=["Accept", "Content-Type"],
    allow_credentials=False,
)


@app.get("/health")
def health_check():
    """Check whether the API is running."""
    return {"status": "ok"}


@app.get("/jobs")
def get_jobs(
    city: Optional[str] = Query(
        default=None,
        min_length=1,
        max_length=80,
        description="Filter jobs by city",
    ),
    q: Optional[str] = Query(
        default=None,
        min_length=1,
        max_length=100,
        description="Search within job title",
    ),
    fresher_only: bool = Query(
        default=True,
        description="Return only fresher-eligible jobs",
    ),
    experience: Optional[str] = Query(
        default=None,
        min_length=1,
        max_length=20,
        description="Experience: entry-level, 0-1, 0-2 or 1-3",
    ),
    page: int = Query(
        default=1,
        ge=1,
        description="Page number",
    ),
    limit: int = Query(
        default=DEFAULT_PAGE_SIZE,
        ge=1,
        le=MAX_PAGE_SIZE,
        description="Number of jobs per page (maximum 50)",
    ),
):
    """Return filtered and paginated job postings."""

    # Reject whitespace-only inputs.
    if city is not None and not city.strip():
        raise HTTPException(
            status_code=422,
            detail="City cannot be empty.",
        )

    if q is not None and not q.strip():
        raise HTTPException(
            status_code=422,
            detail="Search query cannot be empty.",
        )

    if experience is not None and not experience.strip():
        raise HTTPException(
            status_code=422,
            detail="Experience filter cannot be empty.",
        )

    try:
        jobs = load(str(JOBS_FILE))

        # Apply existing search and fresher filtering.
        results = search(
            jobs,
            city=city.strip() if city else None,
            role_contains=q.strip() if q else None,
            fresher_only=fresher_only,
        )

        # Apply experience filtering before pagination.
        results = filter_by_experience(
            results,
            experience_range=(
                experience.strip() if experience else None
            ),
        )

        # Calculate pagination from the filtered results.
        total = len(results)
        total_pages = ceil(total / limit) if total else 0

        start = (page - 1) * limit
        end = start + limit

        items = results[start:end]

        return {
            "items": items,
            "total": total,
            "page": page,
            "limit": limit,
            "total_pages": total_pages,
        }

    except ValueError as error:
        raise HTTPException(
            status_code=400,
            detail=str(error),
        ) from error

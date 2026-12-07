
# Pehla Kadam – Fresher Job Portal

**Find your first opportunity.**

Pehla Kadam is a mobile-first job discovery platform designed to help fresh graduates and early-career professionals find entry-level job opportunities through a simple and intuitive interface.

## Live Application

- **Frontend:** https://pehla-kadam-cyan.vercel.app
- **Backend API:** https://pehla-kadam.onrender.com
- **API Documentation:** https://pehla-kadam.onrender.com/docs
- **GitHub Repository:** https://github.com/DURGAPRASAD4023/pehla-kadam

## Features

- Browse job opportunities for freshers.
- Search jobs by role or keyword.
- Filter jobs by city.
- Filter by experience level.
- Paginated job listings.
- Responsive and mobile-friendly interface.
- Apply Now links for listed opportunities.
- REST API powered by FastAPI.

## Technology Stack

### Frontend
- React
- Vite
- JavaScript
- SCSS Modules
- Axios
- Lucide React

### Backend
- Python
- FastAPI
- Uvicorn
- JSON-based sample job dataset

### Deployment and CI/CD
- GitHub – Source code management
- GitHub Actions – Automated backend and frontend checks
- Render – Backend hosting
- Vercel – Frontend hosting

## Project Structure

```text
pehla-kadam/
├── .github/
│   └── workflows/
│       ├── backend-ci.yml
│       └── frontend-ci.yml
│
├── app-backend/
│   ├── data/
│   │   └── jobs.json
│   ├── jobfeed/
│   ├── tests/
│   ├── app.py
│   └── requirements.txt
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── styles/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── vite.config.js
│
├── .gitignore
└── README.md
```

## Getting Started

### Prerequisites

- Python 3.12 or later
- Node.js 24 or later
- npm

### 1. Clone the Repository

```bash
git clone https://github.com/DURGAPRASAD4023/pehla-kadam.git
cd pehla-kadam
```

### 2. Run the Backend

```bash
cd app-backend

python -m venv .venv
```

Activate the virtual environment.

**Windows PowerShell:**

```powershell
.venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the backend:

```bash
uvicorn app:app --reload
```

Backend URL:

http://127.0.0.1:8000

API documentation:

http://127.0.0.1:8000/docs

### 3. Run the Frontend

Open another terminal:

```bash
cd frontend
npm install
```

Create a `.env` file inside the frontend directory:

```env
VITE_API_URL=http://127.0.0.1:8000
```

Start the frontend:

```bash
npm run dev
```

Frontend URL:

http://localhost:5173

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/health` | API health check |
| GET | `/jobs` | Retrieve and filter paginated jobs |

### Jobs API Query Parameters

| Parameter | Description |
|---|---|
| `city` | Filter jobs by city |
| `q` | Search by job title |
| `fresher_only` | Filter fresher-eligible jobs |
| `experience` | Filter by experience category |
| `page` | Page number |
| `limit` | Results per page (maximum 50) |

Example:

```text
GET /jobs?city=Hyderabad&page=1&limit=8
```

## CI/CD Pipeline

The project uses two independent GitHub Actions workflows.

### Backend CI

Workflow: `.github/workflows/backend-ci.yml`

- Runs when backend files change.
- Installs Python dependencies.
- Executes automated pytest tests.

### Frontend CI

Workflow: `.github/workflows/frontend-ci.yml`

- Runs when frontend files change.
- Installs dependencies using `npm ci`.
- Executes ESLint.
- Runs the production build.

Production deployments are configured separately through Render and Vercel.

## Current Data Source

The current deployment uses a JSON-based sample dataset containing 325 fictional job postings.

The dataset is intended for demonstration and development purposes. Database integration is planned as a future enhancement.

## Future Enhancements

- PostgreSQL database integration.
- Candidate registration and authentication.
- Recruiter accounts and job posting management.
- Job application tracking.
- Saved jobs and candidate dashboards.

## Note

Pehla Kadam is a learning and demonstration project. Job listings and application links are sample data and should be independently verified before applying.

---

**Pehla Kadam – Your first step towards your career.**

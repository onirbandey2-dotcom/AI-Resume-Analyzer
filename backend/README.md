# AI Resume Analyzer - Backend

FastAPI backend for the AI Resume Analyzer application with AI integration, resume parsing, and ATS scoring.

## Features

- User authentication (JWT)
- Resume upload and parsing
- ATS score calculation
- AI-powered analysis (Gemini API)
- Job description analysis
- Resume-job matching
- Interview preparation
- Cover letter generation

## Getting Started

### Prerequisites
- Python 3.12+
- PostgreSQL
- pip

### Installation

```bash
cd backend
pip install -r requirements.txt
```

### Environment Setup

Copy `.env.example` to `.env` and configure:

```bash
cp .env.example .env
```

Update the following:
```
DATABASE_URL=postgresql://user:password@localhost:5432/ai_resume_analyzer
SECRET_KEY=your-secret-key
GEMINI_API_KEY=your-gemini-api-key
```

### Database Setup

```bash
# Create database
createdb ai_resume_analyzer

# Run migrations
alembic upgrade head
```

### Running the Application

```bash
python run.py
```

The API will be available at http://localhost:8000

API documentation: http://localhost:8000/api/docs

## Project Structure

```
backend/
├── app/
│   ├── api/
│   │   └── routes/          # API routes
│   ├── models/              # SQLAlchemy models
│   ├── schemas/             # Pydantic schemas
│   ├── services/            # Business logic
│   ├── core/                # Configuration
│   ├── db/                  # Database setup
│   ├── utils/               # Utilities
│   └── main.py              # FastAPI app
├── migrations/              # Alembic migrations
├── tests/                   # Tests
├── requirements.txt         # Dependencies
└── run.py                   # Startup script
```

## API Endpoints

### Authentication
- `POST /api/v1/auth/signup` - Register user
- `POST /api/v1/auth/login` - Login
- `POST /api/v1/auth/me` - Get current user

### Resumes
- `POST /api/v1/resumes/upload` - Upload resume
- `GET /api/v1/resumes/` - List resumes
- `GET /api/v1/resumes/{id}` - Get resume details
- `GET /api/v1/resumes/{id}/ats-analysis` - Get ATS analysis

### Jobs
- `POST /api/v1/jobs/analyze` - Analyze job description
- `POST /api/v1/jobs/match` - Match resume with job

### AI Features
- `POST /api/v1/ai/suggestions` - Get suggestions
- `POST /api/v1/ai/interview-prep` - Interview preparation
- `POST /api/v1/ai/career-roadmap` - Career roadmap
- `POST /api/v1/ai/cover-letter` - Generate cover letter

## Technologies

- FastAPI
- SQLAlchemy
- PostgreSQL
- Google Generative AI (Gemini)
- PyMuPDF / pdfplumber
- python-docx
- JWT Authentication

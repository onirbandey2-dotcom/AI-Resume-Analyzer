# Architecture Documentation

## Overview

AI Resume Analyzer follows a modern, scalable three-tier architecture:

```
┌─────────────────────────────────────────────────────────────┐
│                        Frontend (React)                      │
│              React 19 + TypeScript + Tailwind CSS           │
│                 (Deployed on Vercel/S3)                     │
└────────────────────────┬────────────────────────────────────┘
                         │ HTTP/REST
                         │ JSON
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                   API Gateway / Load Balancer                │
│                  (Nginx / AWS ALB / Render)                 │
└────────────────────────┬────────────────────────────────────┘
                         │
                         ▼
┌─────────────────────────────────────────────────────────────┐
│                   Backend (FastAPI)                          │
│  Async Python with SQLAlchemy ORM, JWT Auth, AI Integration│
│              (Deployed on Render / AWS EC2)                 │
└────────────────────────┬────────────────────────────────────┘
                         │
          ┌──────────────┼──────────────┐
          ▼              ▼              ▼
    ┌──────────┐  ┌─────────────┐  ┌─────────┐
    │PostgreSQL│  │Gemini API   │  │File     │
    │Database  │  │(Google AI)  │  │Storage  │
    └──────────┘  └─────────────┘  └─────────┘
```

## Frontend Architecture

### Technology Stack
- **Framework**: React 19
- **Language**: TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **State Management**: Zustand (auth, theme) + React Query (server state)
- **Animations**: Framer Motion
- **HTTP Client**: Axios
- **Forms**: React Hook Form

### Directory Structure
```
frontend/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── FileUpload.tsx
│   │   ├── Loading.tsx
│   │   ├── Navbar.tsx
│   │   ├── TextInput.tsx
│   │   ├── TextArea.tsx
│   │   └── Toast.tsx
│   ├── pages/               # Page components
│   │   ├── HomePage.tsx
│   │   ├── LoginPage.tsx
│   │   ├── SignupPage.tsx
│   │   ├── DashboardPage.tsx
│   │   └── ResumeUploadPage.tsx
│   ├── services/            # API services
│   │   └── api.ts           # Axios instance + API methods
│   ├── hooks/               # Custom React hooks
│   │   └── useApi.ts        # React Query hooks
│   ├── types/               # TypeScript interfaces
│   │   └── index.ts
│   ├── context/             # State management
│   │   └── store.ts         # Zustand stores
│   ├── styles/              # Global styles
│   │   └── index.css
│   ├── App.tsx              # Main app with routing
│   └── main.tsx             # Entry point
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── tsconfig.json
```

### Data Flow
```
User Interaction
        ↓
React Component (state)
        ↓
Custom Hook (useApi)
        ↓
React Query (data fetching)
        ↓
API Service (axios)
        ↓
Backend API
```

## Backend Architecture

### Technology Stack
- **Framework**: FastAPI (async)
- **Language**: Python 3.12+
- **Database ORM**: SQLAlchemy
- **Database**: PostgreSQL
- **Authentication**: JWT + Bcrypt
- **AI Integration**: Google Generative AI (Gemini)
- **File Processing**: PyMuPDF, pdfplumber, python-docx

### Directory Structure
```
backend/
├── app/
│   ├── main.py              # FastAPI app initialization
│   ├── api/
│   │   ├── routes/
│   │   │   ├── auth.py      # Authentication endpoints
│   │   │   ├── resumes.py   # Resume management
│   │   │   ├── jobs.py      # Job analysis
│   │   │   └── ai.py        # AI features
│   │   └── deps.py          # Dependency injection
│   ├── models/
│   │   └── __init__.py      # SQLAlchemy models
│   ├── schemas/
│   │   └── __init__.py      # Pydantic validation schemas
│   ├── services/
│   │   ├── auth_service.py
│   │   ├── resume_parser.py
│   │   ├── ats_scorer.py
│   │   ├── ai_service.py
│   │   └── job_analyzer.py
│   ├── core/
│   │   ├── config.py        # Configuration
│   │   └── security.py      # JWT & password handling
│   ├── db/
│   │   └── database.py      # SQLAlchemy setup
│   └── utils/
│       └── helpers.py       # Utility functions
├── migrations/              # Alembic migrations
├── tests/                   # Test suite
├── requirements.txt
├── run.py                   # Server startup
└── alembic.ini
```

### Request Processing Flow
```
HTTP Request
    ↓
FastAPI Router
    ↓
Route Handler (async)
    ↓
Dependency Injection (get_db, get_current_user)
    ↓
Service Layer (business logic)
    ↓
Database ORM (SQLAlchemy)
    ↓
PostgreSQL Database
    ↓
Response (JSON)
```

## Database Architecture

### Schema Design
```
Users
├── id (PK)
├── email (UNIQUE)
├── username (UNIQUE)
├── hashed_password
├── full_name
├── is_active
├── is_verified
├── created_at
└── updated_at

Resumes (FK: user_id)
├── id (PK)
├── user_id (FK)
├── original_filename
├── file_path
├── file_type (pdf/docx)
├── file_size
├── parsed_data (JSON)
├── ats_score (0-100)
├── ats_details (JSON)
├── summary
├── strengths (JSON)
├── weaknesses (JSON)
├── suggestions (JSON)
├── created_at
└── updated_at

JobDescriptions (FK: user_id)
├── id (PK)
├── user_id (FK)
├── title
├── company
├── description
├── required_skills (JSON)
├── required_keywords (JSON)
├── required_experience_years
├── required_education
├── created_at
└── updated_at

Reports (FK: user_id, resume_id, job_id)
├── id (PK)
├── user_id (FK)
├── resume_id (FK)
├── job_description_id (FK)
├── report_type
├── report_data (JSON)
├── pdf_path
├── created_at
└── updated_at

InterviewQuestions (FK: user_id, resume_id)
├── id (PK)
├── user_id (FK)
├── resume_id (FK)
├── question_type (hr/technical/project)
├── question
├── answer_tips (JSON)
├── created_at
└── updated_at

ActivityLogs (FK: user_id)
├── id (PK)
├── user_id (FK)
├── action
├── description
├── metadata (JSON)
├── created_at
└── updated_at
```

### Indexes
- user.email (unique)
- user.username (unique)
- resume.user_id
- resume.ats_score
- job.user_id
- report.user_id
- activity_log.user_id
- activity_log.created_at

## Services & Business Logic

### Resume Parsing Service
```
Upload File
    ↓
Extract Text (PDF/DOCX)
    ↓
Parse Components:
  ├─ Name extraction
  ├─ Contact info (email, phone)
  ├─ Social links (LinkedIn, GitHub)
  ├─ Skills identification
  ├─ Education extraction
  ├─ Experience parsing
  └─ Projects detection
    ↓
Return ParsedResume object
```

### ATS Scoring Engine
```
Parsed Resume
    ↓
Score Components:
  ├─ Formatting (20 pts)
  ├─ Skills (20 pts)
  ├─ Experience (20 pts)
  ├─ Projects (15 pts)
  ├─ Education (15 pts)
  ├─ Contact Info (10 pts)
  └─ Readability (5 pts)
    ↓
Calculate Weighted Total (0-100)
    ↓
Return Score & Details
```

### AI Service
```
User Request
    ↓
Check Gemini API availability
    ├─ Yes → Call Gemini API
    └─ No → Use Fallback Implementation
    ↓
Generate Content
    ├─ Summary
    ├─ Strengths/Weaknesses
    ├─ Suggestions
    ├─ Interview Questions
    ├─ Career Roadmap
    └─ Cover Letter
    ↓
Return AI-generated content
```

### Job Matching Service
```
Resume + Job Description
    ↓
Extract Job Requirements
    ├─ Skills
    ├─ Keywords
    ├─ Experience
    └─ Education
    ↓
Compare with Resume
    ├─ Skill Match %
    ├─ Keyword Match %
    ├─ Experience Match %
    └─ Education Match %
    ↓
Calculate Overall Fit (Weighted)
    ↓
Return Matching Analysis
```

## Authentication & Security

### JWT Flow
```
1. User Login/Signup
    ↓
2. Credentials Validated
    ↓
3. JWT Token Generated
   ├─ Header: {alg: HS256, typ: JWT}
   ├─ Payload: {sub: user_id, exp: timestamp}
   └─ Signature: HMAC-SHA256
    ↓
4. Token Sent to Client
    ↓
5. Client Stores Token (localStorage)
    ↓
6. Client Includes Token in Request Headers
    ↓
7. Backend Validates Token
    ├─ Verify Signature
    ├─ Check Expiration
    └─ Decode Payload
    ↓
8. Grant Access or Reject
```

### Password Hashing
```
Plain Password
    ↓
Bcrypt Hashing (rounds: 12)
    ↓
Hashed Password (stored in DB)
    ↓
Login Attempt
    ↓
Compare with Hash
    ├─ Match → Grant Access
    └─ No Match → Reject
```

## Deployment Architecture

### Development
```
Local Machine
├── Frontend Dev Server (http://localhost:3000)
├── Backend Dev Server (http://localhost:8000)
└── PostgreSQL Local (localhost:5432)
```

### Production
```
CDN
├── Frontend (Vercel)
├── Static Assets

API Gateway
├── Backend (Render)
├── Load Balancer
└── SSL/TLS

Database
└── PostgreSQL (Cloud)

File Storage
└── AWS S3 / Cloud Storage
```

## Scalability Considerations

### Frontend Scalability
- Code splitting
- Lazy loading
- Caching strategy
- CDN distribution
- Static asset optimization

### Backend Scalability
- Horizontal scaling (multiple instances)
- Load balancing
- Database connection pooling
- Query optimization
- Caching layer (Redis)
- Async processing (Celery for heavy tasks)

### Database Scalability
- Read replicas
- Partitioning
- Indexing strategy
- Connection pooling
- Regular maintenance

## Performance Optimization

### Frontend
- React.memo for expensive components
- useCallback for event handlers
- Lazy loading with Suspense
- Image optimization
- Bundle size analysis

### Backend
- Async/await for I/O operations
- Query optimization
- Connection pooling
- Caching frequently accessed data
- Background job processing

### Database
- Proper indexing
- Query analysis
- Connection pooling
- Regular vacuuming
- Archiving old data

## Error Handling & Logging

### Frontend Error Handling
- Try-catch in React hooks
- Error boundaries
- Toast notifications
- User-friendly error messages
- Sentry integration

### Backend Error Handling
- FastAPI exception handlers
- Structured logging
- Error tracking
- Request/response logging
- Audit trails

## Monitoring & Analytics

### Application Monitoring
- Error tracking (Sentry)
- Performance monitoring (New Relic)
- Uptime monitoring (Uptime Robot)
- User analytics (Google Analytics)
- API monitoring

### Infrastructure Monitoring
- Resource usage (CPU, Memory)
- Database performance
- Network latency
- Deployment status
- Security alerts

---

For more details on specific components, see other documentation files.

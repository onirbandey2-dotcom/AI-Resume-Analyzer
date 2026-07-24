# AI Resume Analyzer & ATS Score Checker

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Python](https://img.shields.io/badge/python-3.12+-blue)
![React](https://img.shields.io/badge/react-19-blue)
![FastAPI](https://img.shields.io/badge/fastapi-0.104-green)

A complete AI-powered web application that analyzes resumes, predicts ATS (Applicant Tracking System) compatibility, compares resumes with job descriptions, provides intelligent feedback, recommends improvements, and generates interview preparation content.

## 🌟 Features

### Core Features
- ✅ **Resume Upload** - Support for PDF and DOCX files with drag-and-drop
- ✅ **Resume Parsing** - Extract name, email, phone, LinkedIn, GitHub, skills, education, experience, projects
- ✅ **ATS Score Analysis** - Detailed scoring (0-100) with breakdown:
  - Formatting (20 points)
  - Skills (20 points)
  - Experience (20 points)
  - Projects (15 points)
  - Education (15 points)
  - Contact Info (10 points)
  
### AI-Powered Features
- ✅ **Resume Summary** - AI-generated professional summaries
- ✅ **Strengths & Weaknesses** - Automated analysis of resume strengths/weaknesses
- ✅ **Suggestions** - Personalized improvement recommendations
- ✅ **Job Matching** - Compare resume with job descriptions
- ✅ **Interview Preparation** - Generate HR, technical, and project-specific questions
- ✅ **Career Roadmap** - Personalized career growth path
- ✅ **Cover Letter Generation** - Professional cover letters based on resume and job description

### Dashboard Features
- ✅ **User Authentication** - Secure JWT-based authentication
- ✅ **Resume History** - View and manage all uploaded resumes
- ✅ **Analytics Dashboard** - Visual charts and statistics
- ✅ **Dark Mode** - Beautiful light and dark theme support
- ✅ **Reports** - Generate and download professional PDF reports

## 🏗️ Architecture

### Tech Stack

**Frontend:**
- React 19 with TypeScript
- Vite for fast development
- Tailwind CSS for styling
- Framer Motion for animations
- React Query for data fetching
- React Hook Form for form management
- Chart.js for analytics

**Backend:**
- FastAPI with async support
- PostgreSQL database
- SQLAlchemy ORM
- Alembic for migrations
- Google Generative AI (Gemini) integration
- PyMuPDF & pdfplumber for PDF parsing
- python-docx for DOCX parsing

**Deployment:**
- Docker & Docker Compose
- Render (Backend)
- Vercel (Frontend)
- PostgreSQL (Cloud)

## 📁 Project Structure

```
AI Resume Analyzer/
├── backend/
│   ├── app/
│   │   ├── api/routes/        # API endpoints
│   │   ├── core/              # Config & security
│   │   ├── db/                # Database setup
│   │   ├── models/            # Database models
│   │   ├── schemas/           # Pydantic schemas
│   │   ├── services/          # Business logic
│   │   └── utils/             # Utilities
│   ├── migrations/            # Alembic migrations
│   ├── tests/                 # Test files
│   ├── requirements.txt       # Python dependencies
│   ├── run.py                 # Startup script
│   └── README.md
│
├── frontend/
│   ├── src/
│   │   ├── components/        # Reusable components
│   │   ├── pages/             # Page components
│   │   ├── services/          # API services
│   │   ├── hooks/             # Custom hooks
│   │   ├── types/             # TypeScript types
│   │   ├── context/           # State management
│   │   ├── styles/            # Global styles
│   │   ├── App.tsx            # Main component
│   │   └── main.tsx           # Entry point
│   ├── index.html
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.js
│   └── README.md
│
├── docker/
│   ├── Dockerfile.backend
│   ├── Dockerfile.frontend
│   └── docker-compose.yml
│
├── database/                  # Database scripts
├── docs/                      # Documentation
├── setup.sh                   # Linux/Mac setup
├── setup.bat                  # Windows setup
├── README.md                  # This file
└── .gitignore
```

## 🚀 Getting Started

### Prerequisites
- Python 3.12+
- Node.js 18+
- PostgreSQL 13+
- Docker & Docker Compose (optional)

### Quick Start (Docker)

```bash
# Clone repository
git clone <repository-url>
cd "AI Resume Analyzer"

# Setup environment
cp backend/.env.example backend/.env

# Update backend/.env with your Gemini API key and database URL

# Start with Docker Compose
cd docker
docker-compose up
```

The application will be available at:
- Frontend: http://localhost:3000
- Backend: http://localhost:8000
- API Docs: http://localhost:8000/api/docs

### Manual Setup

#### Backend Setup

```bash
# Navigate to backend directory
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Setup environment
cp .env.example .env

# Update .env with your configuration
# - Database URL
# - Gemini API Key
# - Secret Key

# Create database
createdb ai_resume_analyzer

# Run migrations
alembic upgrade head

# Start backend
python run.py
```

#### Frontend Setup

```bash
# Navigate to frontend directory
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## 📚 API Documentation

### Authentication Endpoints

```
POST   /api/v1/auth/signup              - Register user
POST   /api/v1/auth/login               - Login
GET    /api/v1/auth/me                  - Get current user
POST   /api/v1/auth/change-password     - Change password
```

### Resume Endpoints

```
POST   /api/v1/resumes/upload           - Upload resume
GET    /api/v1/resumes/                 - List user resumes
GET    /api/v1/resumes/{id}             - Get resume details
DELETE /api/v1/resumes/{id}             - Delete resume
GET    /api/v1/resumes/{id}/ats-analysis - Get ATS analysis
```

### Job Description Endpoints

```
POST   /api/v1/jobs/analyze             - Analyze job description
GET    /api/v1/jobs/                    - List job descriptions
DELETE /api/v1/jobs/{id}                - Delete job description
POST   /api/v1/jobs/match               - Match resume with job
```

### AI Endpoints

```
POST   /api/v1/ai/suggestions           - Get suggestions
POST   /api/v1/ai/interview-prep        - Interview preparation
POST   /api/v1/ai/career-roadmap        - Career roadmap
POST   /api/v1/ai/cover-letter          - Generate cover letter
POST   /api/v1/ai/strengths-weaknesses  - Analyze strengths/weaknesses
```

## 🔐 Security Features

- JWT token-based authentication
- Password hashing with bcrypt
- CORS protection
- SQL injection prevention with SQLAlchemy ORM
- Rate limiting ready
- Environment variable management

## 📊 Database Schema

### Users Table
- id, email, username, hashed_password, full_name, is_active, is_verified

### Resumes Table
- id, user_id, filename, file_path, file_type, file_size
- parsed_data (JSON), ats_score, ats_details (JSON)
- summary, strengths, weaknesses, suggestions

### Job Descriptions Table
- id, user_id, title, company, description
- required_skills, required_keywords, required_experience_years

### Reports Table
- id, user_id, resume_id, job_description_id
- report_type, report_data (JSON), pdf_path

### Interview Questions Table
- id, user_id, resume_id, question_type, question, answer_tips

### Activity Logs Table
- id, user_id, action, description, metadata (JSON)

## 🎨 UI Features

- Modern SaaS dashboard design
- Responsive layout (mobile, tablet, desktop)
- Dark mode / Light mode toggle
- Smooth animations with Framer Motion
- Interactive charts with Chart.js
- Loading skeletons
- Toast notifications
- Error pages
- Empty states

## 📈 Features Roadmap

- [ ] LinkedIn profile import
- [ ] Resume template library
- [ ] Batch resume processing
- [ ] Advanced analytics
- [ ] Team collaboration
- [ ] Resume versioning
- [ ] Custom branding
- [ ] API access for developers

## 🧪 Testing

```bash
# Backend tests
cd backend
pytest

# Frontend tests
cd frontend
npm run test
```

## 📦 Deployment

### Deploy Backend on Render

1. Create account on Render.com
2. Create new Web Service
3. Connect GitHub repository
4. Set environment variables
5. Deploy

### Deploy Frontend on Vercel

1. Create account on Vercel
2. Import project from GitHub
3. Set environment variables
4. Deploy

### Database on Render/AWS RDS

Use managed PostgreSQL service on Render or AWS RDS

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🙏 Acknowledgments

- Google Generative AI (Gemini) for AI features
- FastAPI community for the amazing framework
- React and TypeScript communities

## 📞 Support

For issues and questions, please open an issue on GitHub or contact support.

## 🎓 Built For

This is a final-year B.Tech CSE project with industry-level architecture, following:
- SOLID principles
- Clean Architecture
- RESTful API design
- Best practices in security
- Professional code standards

---

**Made with ❤️ by AI Resume Pro Team**

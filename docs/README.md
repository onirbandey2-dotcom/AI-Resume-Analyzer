# Documentation

## Project Overview

AI Resume Analyzer & ATS Score Checker is a comprehensive web application designed to help job seekers optimize their resumes for Applicant Tracking Systems (ATS) and improve their chances of landing their dream job.

## Table of Contents

1. [Architecture](./ARCHITECTURE.md)
2. [API Reference](./API.md)
3. [Database Schema](./DATABASE.md)
4. [Deployment Guide](./DEPLOYMENT.md)
5. [Development Guide](./DEVELOPMENT.md)

## Key Technologies

### Backend
- **Framework**: FastAPI with async/await
- **Database**: PostgreSQL with SQLAlchemy ORM
- **AI Integration**: Google Generative AI (Gemini API)
- **Authentication**: JWT tokens with bcrypt hashing
- **Resume Parsing**: PyMuPDF, pdfplumber, python-docx

### Frontend
- **Framework**: React 19 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **State Management**: Zustand + React Query
- **Animations**: Framer Motion

## Features Overview

### 1. Resume Upload & Parsing
- Accepts PDF and DOCX formats
- Drag-and-drop interface
- Extracts comprehensive resume information:
  - Contact details (email, phone, LinkedIn, GitHub)
  - Professional summary
  - Skills and keywords
  - Work experience
  - Education
  - Projects and achievements
  - Certifications

### 2. ATS Score Analysis
Provides detailed scoring breakdown:
- **Formatting Score** (0-20): Structure, sections, readability
- **Skills Score** (0-20): Keyword density, technical skills
- **Experience Score** (0-20): Work history completeness
- **Projects Score** (0-15): Project demonstrations
- **Education Score** (0-15): Educational qualifications
- **Contact Info Score** (0-10): Availability of contact methods
- **Readability Score** (0-5): Overall presentation

**Total ATS Score**: 0-100

### 3. AI-Powered Features
- **Resume Summary**: AI-generated professional summary
- **Strengths & Weaknesses**: Automated SWOT analysis
- **Suggestions**: Personalized recommendations
- **Interview Prep**: Generate interview questions with tips
- **Career Roadmap**: Path to career advancement
- **Cover Letter**: Generate professional cover letters
- **Salary Estimation**: Market-based salary ranges

### 4. Job Matching
- Paste job description
- Compare resume with requirements
- Analyze:
  - Skill matching percentage
  - Keyword coverage
  - Experience alignment
  - Education fit
  - Overall compatibility score

### 5. User Dashboard
- Resume upload history
- ATS score tracking
- Analytics and charts
- Quick actions
- Profile management

## User Roles

### Job Seeker
- Upload resumes
- View ATS analysis
- Get AI suggestions
- Match with jobs
- Prepare for interviews
- Download reports

### Future: Recruiter
- Create job postings
- View candidate matches
- Bulk resume screening
- Analytics dashboard

## Scoring Methodology

### ATS Score Calculation
Each component is weighted:
- Formatting: 15%
- Skills: 20%
- Experience: 20%
- Projects: 15%
- Education: 15%
- Contact Info: 10%
- Readability: 5%

Final score = (Category Score / Max Score) × Weight × 100

### Job Match Calculation
- Skill Match: 35%
- Keywords: 25%
- Experience: 25%
- Education: 15%

Overall Fit = Sum(Category Match × Weight)

## Security Considerations

1. **Authentication**
   - JWT tokens for stateless auth
   - Refresh token rotation
   - HTTPS only in production
   - Secure token storage

2. **Data Protection**
   - Password hashing with bcrypt
   - SQL injection prevention (SQLAlchemy ORM)
   - CORS configuration
   - Environment variable management

3. **Privacy**
   - User data encryption
   - GDPR compliance ready
   - Data retention policies
   - Audit logging

## Performance Optimization

1. **Backend**
   - Async/await for I/O operations
   - Connection pooling
   - Query optimization
   - Caching strategy

2. **Frontend**
   - Code splitting
   - Lazy loading
   - Image optimization
   - CSS minification

3. **Database**
   - Indexed columns
   - Query optimization
   - Connection pooling
   - Regular maintenance

## Future Enhancements

1. **Advanced Features**
   - LinkedIn profile import
   - Resume template library
   - Batch processing
   - Team collaboration
   - Version control

2. **Integrations**
   - LinkedIn API
   - Indeed API
   - Gmail integration
   - Calendar sync

3. **AI Improvements**
   - Fine-tuned models
   - Custom training
   - Multilingual support
   - Vision API for OCR

4. **Business**
   - Premium subscriptions
   - API for developers
   - B2B recruiting platform
   - Training courses

## Support & Maintenance

- Regular security updates
- Database optimization
- Performance monitoring
- User feedback incorporation
- Bug fixes and patches

---

For more detailed information, see the specific documentation files in this directory.

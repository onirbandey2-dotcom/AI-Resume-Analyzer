# API Reference

Complete API documentation for AI Resume Analyzer backend.

## Base URL
```
http://localhost:8000/api/v1
```

## Authentication

All protected endpoints require a Bearer token in the Authorization header:

```
Authorization: Bearer <token>
```

## Response Format

All responses follow this structure:

### Success Response (2xx)
```json
{
  "data": {},
  "message": "Success message"
}
```

### Error Response (4xx, 5xx)
```json
{
  "detail": "Error description"
}
```

## Endpoints

### Authentication

#### Sign Up
```
POST /auth/signup
```

**Request Body:**
```json
{
  "email": "user@example.com",
  "username": "username",
  "password": "password",
  "full_name": "Full Name"
}
```

**Response (201):**
```json
{
  "id": 1,
  "email": "user@example.com",
  "username": "username",
  "full_name": "Full Name",
  "access_token": "eyJhbGc...",
  "token_type": "bearer"
}
```

#### Login
```
POST /auth/login
```

**Request Body:**
```json
{
  "email": "user@example.com",
  "password": "password"
}
```

**Response (200):**
```json
{
  "id": 1,
  "email": "user@example.com",
  "username": "username",
  "access_token": "eyJhbGc...",
  "token_type": "bearer"
}
```

#### Get Current User
```
GET /auth/me
```

**Response (200):**
```json
{
  "id": 1,
  "email": "user@example.com",
  "username": "username",
  "full_name": "Full Name",
  "is_active": true,
  "is_verified": true
}
```

#### Change Password
```
POST /auth/change-password
```

**Request Body:**
```json
{
  "old_password": "oldpassword",
  "new_password": "newpassword",
  "confirm_password": "newpassword"
}
```

**Response (200):**
```json
{
  "message": "Password changed successfully"
}
```

### Resumes

#### Upload Resume
```
POST /resumes/upload
```

**Request:** multipart/form-data
- file: File (PDF or DOCX)

**Response (201):**
```json
{
  "id": 1,
  "user_id": 1,
  "original_filename": "resume.pdf",
  "ats_score": 85,
  "summary": "Professional software engineer...",
  "parsed_data": {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "skills": ["Python", "React", "PostgreSQL"],
    "experience": [...],
    "education": [...]
  }
}
```

#### List Resumes
```
GET /resumes/?skip=0&limit=10
```

**Response (200):**
```json
[
  {
    "id": 1,
    "original_filename": "resume.pdf",
    "ats_score": 85,
    "created_at": "2024-01-15T10:30:00",
    "file_type": "pdf"
  }
]
```

#### Get Resume Details
```
GET /resumes/{resume_id}
```

**Response (200):**
```json
{
  "id": 1,
  "original_filename": "resume.pdf",
  "ats_score": 85,
  "parsed_data": {
    "name": "John Doe",
    "email": "john@example.com",
    "phone": "+1234567890",
    "linkedin": "https://linkedin.com/in/johndoe",
    "github": "https://github.com/johndoe",
    "skills": ["Python", "React", "PostgreSQL", "Docker"],
    "experience": [
      {
        "company": "Tech Corp",
        "role": "Senior Developer",
        "duration": "2021-2024"
      }
    ],
    "education": [
      {
        "institution": "University",
        "degree": "B.Tech",
        "field": "Computer Science",
        "year": 2021
      }
    ],
    "projects": [
      {
        "title": "Project Name",
        "description": "...",
        "technologies": ["Python", "React"]
      }
    ]
  },
  "strengths": ["Good technical skills", "..."],
  "weaknesses": ["Missing certifications", "..."],
  "suggestions": ["Add metrics to achievements", "..."]
}
```

#### Get ATS Analysis
```
GET /resumes/{resume_id}/ats-analysis
```

**Response (200):**
```json
{
  "total_score": 85,
  "scoring_breakdown": {
    "formatting": 18,
    "skills": 20,
    "experience": 18,
    "projects": 14,
    "education": 12,
    "contact_info": 9,
    "readability": 4
  },
  "detailed_feedback": {
    "formatting": "Good structure with clear sections",
    "skills": "Relevant technical skills identified",
    "experience": "Strong professional background",
    "projects": "Add more project descriptions",
    "education": "Consider adding certifications",
    "contact_info": "Include portfolio link",
    "readability": "Easy to scan"
  }
}
```

#### Delete Resume
```
DELETE /resumes/{resume_id}
```

**Response (200):**
```json
{
  "message": "Resume deleted successfully"
}
```

### Jobs

#### Analyze Job Description
```
POST /jobs/analyze
```

**Request Body:**
```json
{
  "title": "Senior Developer",
  "company": "Tech Corp",
  "description": "We are looking for a Senior Developer...",
  "save": true
}
```

**Response (201):**
```json
{
  "id": 1,
  "title": "Senior Developer",
  "company": "Tech Corp",
  "required_skills": ["Python", "React", "PostgreSQL"],
  "keywords": ["remote", "full-time", "competitive salary"],
  "experience_required": 5,
  "education_required": "Bachelor's"
}
```

#### List Job Descriptions
```
GET /jobs/?skip=0&limit=10
```

**Response (200):**
```json
[
  {
    "id": 1,
    "title": "Senior Developer",
    "company": "Tech Corp",
    "created_at": "2024-01-15T10:30:00"
  }
]
```

#### Match Resume with Job
```
POST /jobs/match
```

**Request Body:**
```json
{
  "resume_id": 1,
  "job_id": 1
}
```

**Response (200):**
```json
{
  "overall_match": 82,
  "skill_match": {
    "score": 85,
    "matched_skills": ["Python", "React"],
    "missing_skills": ["Kubernetes", "AWS"]
  },
  "keyword_match": {
    "score": 80,
    "matched_keywords": ["remote", "senior"],
    "missing_keywords": ["clearance"]
  },
  "experience_match": {
    "score": 90,
    "required_years": 5,
    "resume_years": 7
  },
  "education_match": {
    "score": 100,
    "required": "Bachelor's",
    "resume": "Master's"
  },
  "recommendations": [
    "Highlight Python and React projects",
    "Consider adding Kubernetes experience"
  ]
}
```

#### Delete Job Description
```
DELETE /jobs/{job_id}
```

**Response (200):**
```json
{
  "message": "Job description deleted successfully"
}
```

### AI Features

#### Get Suggestions
```
POST /ai/suggestions
```

**Request Body:**
```json
{
  "resume_id": 1
}
```

**Response (200):**
```json
{
  "professional_improvements": [
    "Quantify achievements with metrics",
    "Add action verbs to descriptions"
  ],
  "action_verbs": ["Spearheaded", "Orchestrated", "Accelerated"],
  "skill_recommendations": [
    "Add Cloud Certifications",
    "Learn Kubernetes"
  ],
  "section_improvements": {
    "skills": "Group by category (Frontend, Backend, DevOps)",
    "experience": "Add more quantifiable results"
  }
}
```

#### Get Interview Preparation
```
POST /ai/interview-prep
```

**Request Body:**
```json
{
  "resume_id": 1,
  "job_id": 1
}
```

**Response (200):**
```json
{
  "hr_questions": [
    {
      "question": "Tell me about your greatest achievement",
      "answer_tips": ["Use STAR method", "Highlight impact"]
    }
  ],
  "technical_questions": [
    {
      "question": "Explain your approach to system design",
      "answer_tips": ["Discuss scalability", "Consider trade-offs"]
    }
  ],
  "project_questions": [
    {
      "question": "Walk us through your E-commerce project",
      "answer_tips": ["Explain challenges", "Show problem-solving"]
    }
  ]
}
```

#### Get Career Roadmap
```
POST /ai/career-roadmap
```

**Request Body:**
```json
{
  "resume_id": 1
}
```

**Response (200):**
```json
{
  "current_level": "Mid-level Developer",
  "next_step": "Senior Developer (2-3 years)",
  "required_skills": ["System Design", "Team Leadership", "Advanced DevOps"],
  "recommended_certifications": ["AWS Solutions Architect", "Kubernetes CKA"],
  "learning_path": [
    {
      "topic": "System Design Fundamentals",
      "duration": "3 months",
      "resources": ["System Design Interview book", "LeetCode"]
    }
  ],
  "timeline": {
    "3_months": "Learn system design basics",
    "6_months": "Gain cloud experience",
    "12_months": "Take on leadership role",
    "24_months": "Aim for senior position"
  }
}
```

#### Generate Cover Letter
```
POST /ai/cover-letter
```

**Request Body:**
```json
{
  "resume_id": 1,
  "job_id": 1,
  "company_name": "Tech Corp"
}
```

**Response (200):**
```json
{
  "cover_letter": "Dear Hiring Manager,\n\nI am writing to express my strong interest in the Senior Developer position at Tech Corp...",
  "sections": {
    "opening": "Introduction paragraph",
    "body": "Main content paragraphs",
    "closing": "Closing paragraph"
  }
}
```

#### Analyze Strengths & Weaknesses
```
POST /ai/strengths-weaknesses
```

**Request Body:**
```json
{
  "resume_id": 1
}
```

**Response (200):**
```json
{
  "strengths": [
    "Strong technical skills foundation",
    "Diverse project experience",
    "Clear career progression"
  ],
  "weaknesses": [
    "Limited management experience",
    "Few relevant certifications",
    "Weak quantified achievements"
  ],
  "opportunities": [
    "Pursue AWS certification",
    "Lead more projects",
    "Document metrics and impact"
  ],
  "threats": [
    "Skill gaps in emerging technologies",
    "Limited soft skills demonstration"
  ]
}
```

## Error Codes

| Code | Message | Description |
|------|---------|-------------|
| 200 | OK | Successful request |
| 201 | Created | Resource created successfully |
| 400 | Bad Request | Invalid request parameters |
| 401 | Unauthorized | Missing or invalid authentication |
| 403 | Forbidden | Insufficient permissions |
| 404 | Not Found | Resource not found |
| 409 | Conflict | Resource already exists |
| 413 | Payload Too Large | File size exceeds limit |
| 500 | Internal Server Error | Server error |

## Rate Limiting

API limits: 100 requests per minute per user

Headers returned:
- `X-RateLimit-Limit`: Maximum requests
- `X-RateLimit-Remaining`: Remaining requests
- `X-RateLimit-Reset`: Reset timestamp

## Pagination

For list endpoints, use query parameters:
- `skip`: Number of items to skip (default: 0)
- `limit`: Number of items to return (default: 10, max: 100)

Example:
```
GET /resumes/?skip=0&limit=20
```

## File Upload

Supported formats:
- PDF (.pdf)
- Microsoft Word (.docx)

Maximum file size: 10MB

---

For more information, visit `/api/docs` for interactive API documentation.

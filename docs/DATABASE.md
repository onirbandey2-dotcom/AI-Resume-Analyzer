# Database Documentation

## Overview

AI Resume Analyzer uses PostgreSQL as its primary database with SQLAlchemy ORM for data abstraction.

## Database Setup

### Connection Configuration

**Database Connection String:**
```
postgresql://username:password@host:port/database_name
```

**Example:**
```
postgresql://postgres:password@localhost:5432/ai_resume_analyzer
```

### Creating Database

```bash
# Using psql
createdb ai_resume_analyzer

# Using SQL
psql -U postgres
CREATE DATABASE ai_resume_analyzer;
```

### Migrations with Alembic

```bash
# Create migration
alembic revision --autogenerate -m "Create users table"

# Apply migration
alembic upgrade head

# Rollback
alembic downgrade -1

# View history
alembic history
```

## Database Schema

### 1. Users Table

Stores user account information.

```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  email VARCHAR(255) UNIQUE NOT NULL,
  username VARCHAR(100) UNIQUE NOT NULL,
  hashed_password VARCHAR(255) NOT NULL,
  full_name VARCHAR(255),
  is_active BOOLEAN DEFAULT true,
  is_verified BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_username ON users(username);
```

### 2. Resumes Table

Stores uploaded resumes and analysis results.

```sql
CREATE TABLE resumes (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  original_filename VARCHAR(255) NOT NULL,
  file_path VARCHAR(500) NOT NULL,
  file_type VARCHAR(10) NOT NULL,
  file_size INTEGER,
  parsed_data JSONB,
  ats_score INTEGER,
  ats_details JSONB,
  summary TEXT,
  strengths JSONB,
  weaknesses JSONB,
  suggestions JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_resumes_user_id ON resumes(user_id);
CREATE INDEX idx_resumes_ats_score ON resumes(ats_score);
CREATE INDEX idx_resumes_created_at ON resumes(created_at DESC);
```

### 3. JobDescriptions Table

Stores job postings and analysis.

```sql
CREATE TABLE job_descriptions (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title VARCHAR(255) NOT NULL,
  company VARCHAR(255) NOT NULL,
  description TEXT NOT NULL,
  required_skills JSONB,
  required_keywords JSONB,
  required_experience_years INTEGER,
  required_education VARCHAR(100),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_jobs_user_id ON job_descriptions(user_id);
CREATE INDEX idx_jobs_created_at ON job_descriptions(created_at DESC);
```

### 4. Reports Table

Stores generated reports and analysis results.

```sql
CREATE TABLE reports (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  resume_id INTEGER REFERENCES resumes(id) ON DELETE SET NULL,
  job_description_id INTEGER REFERENCES job_descriptions(id) ON DELETE SET NULL,
  report_type VARCHAR(50),
  report_data JSONB,
  pdf_path VARCHAR(500),
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_reports_user_id ON reports(user_id);
CREATE INDEX idx_reports_resume_id ON reports(resume_id);
```

### 5. InterviewQuestions Table

Stores generated interview questions.

```sql
CREATE TABLE interview_questions (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  resume_id INTEGER REFERENCES resumes(id) ON DELETE SET NULL,
  question_type VARCHAR(50),
  question TEXT NOT NULL,
  answer_tips JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_interview_user_id ON interview_questions(user_id);
CREATE INDEX idx_interview_resume_id ON interview_questions(resume_id);
```

### 6. ActivityLogs Table

Tracks user activities for audit and analytics.

```sql
CREATE TABLE activity_logs (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  action VARCHAR(100) NOT NULL,
  description TEXT,
  metadata JSONB,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE INDEX idx_activity_user_id ON activity_logs(user_id);
CREATE INDEX idx_activity_created_at ON activity_logs(created_at DESC);
```

## Entity Relationships

```
Users (1) ──→ (Many) Resumes
     ├──→ (Many) JobDescriptions
     ├──→ (Many) Reports
     ├──→ (Many) InterviewQuestions
     └──→ (Many) ActivityLogs

Resumes (1) ──→ (Many) Reports

JobDescriptions (1) ──→ (Many) Reports
```

## JSONB Field Structures

### Resume parsed_data
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "phone": "+1234567890",
  "linkedin": "https://linkedin.com/in/johndoe",
  "github": "https://github.com/johndoe",
  "portfolio": "https://johndoe.com",
  "summary": "Professional summary...",
  "skills": ["Python", "React", "PostgreSQL"],
  "experience": [
    {
      "company": "Tech Corp",
      "role": "Senior Developer",
      "duration": "2021-2024",
      "description": "..."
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
}
```

### ATS Details
```json
{
  "formatting": {
    "score": 18,
    "max": 20,
    "feedback": "Good structure..."
  },
  "skills": {
    "score": 20,
    "max": 20,
    "identified_skills": ["Python", "React"]
  },
  "experience": {
    "score": 18,
    "max": 20,
    "total_years": 5
  },
  "projects": {
    "score": 14,
    "max": 15,
    "count": 3
  },
  "education": {
    "score": 12,
    "max": 15,
    "qualifications": ["B.Tech"]
  },
  "contact": {
    "score": 9,
    "max": 10,
    "missing": ["portfolio"]
  }
}
```

## Database Maintenance

### Backup

```bash
# Full backup
pg_dump ai_resume_analyzer > backup.sql

# Compress backup
pg_dump ai_resume_analyzer | gzip > backup.sql.gz

# Backup with custom format
pg_dump -Fc ai_resume_analyzer > backup.dump
```

### Restore

```bash
# From SQL file
psql ai_resume_analyzer < backup.sql

# From compressed file
gunzip -c backup.sql.gz | psql ai_resume_analyzer

# From custom format
pg_restore -d ai_resume_analyzer backup.dump
```

### Optimization

```sql
-- Analyze query performance
EXPLAIN ANALYZE SELECT * FROM resumes WHERE user_id = 1;

-- Vacuum and analyze
VACUUM ANALYZE;

-- Check table sizes
SELECT schemaname, tablename, 
       pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) AS size
FROM pg_tables
WHERE schemaname NOT IN ('pg_catalog', 'information_schema')
ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC;

-- Index usage statistics
SELECT relname, indexname, idx_scan
FROM pg_stat_user_indexes
ORDER BY idx_scan DESC;
```

### Monitoring

```sql
-- Active connections
SELECT usename, count(*) FROM pg_stat_activity 
GROUP BY usename;

-- Long running queries
SELECT pid, usename, query, query_start, state
FROM pg_stat_activity
WHERE state != 'idle'
ORDER BY query_start;

-- Cache hit ratio
SELECT sum(heap_blks_read) as heap_read, sum(heap_blks_hit)  as heap_hit, 
       (sum(heap_blks_hit) - sum(heap_blks_read)) / sum(heap_blks_hit) as ratio
FROM pg_statio_user_tables;
```

## Performance Tuning

### Connection Pooling
```python
from sqlalchemy import create_engine
from sqlalchemy.pool import QueuePool

engine = create_engine(
    DATABASE_URL,
    poolclass=QueuePool,
    pool_size=10,
    max_overflow=20,
    pool_pre_ping=True
)
```

### Query Optimization

1. Use appropriate indexes
2. Avoid SELECT *
3. Use pagination
4. Avoid N+1 queries (use eager loading)
5. Cache frequently queried data

### Scaling

1. **Read Replicas**: For read-heavy workloads
2. **Partitioning**: For large tables
3. **Sharding**: For distributed systems
4. **Caching**: Redis for hot data

## Data Retention & Archiving

### Retention Policy
- User accounts: Indefinite (unless deleted)
- Resumes: 2 years (after user deletion)
- Reports: 1 year
- Activity logs: 90 days
- Temporary uploads: 24 hours

### Archiving
```sql
-- Archive old activity logs
INSERT INTO activity_logs_archive
SELECT * FROM activity_logs 
WHERE created_at < NOW() - INTERVAL '90 days';

DELETE FROM activity_logs 
WHERE created_at < NOW() - INTERVAL '90 days';
```

## Security Considerations

1. **User Passwords**: Never stored in plain text (bcrypt hashed)
2. **Sensitive Data**: Consider encryption for PII
3. **Access Control**: Row-level security for multi-tenant data
4. **Audit Trail**: Activity logs for all changes
5. **Backups**: Regular secure backups

---

For more information about database management, refer to PostgreSQL documentation.

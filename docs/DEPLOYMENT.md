# Deployment Guide

## Prerequisites

- Docker & Docker Compose
- Git
- Cloud service accounts (Render, Vercel, etc.)
- Domain name (optional)

## Local Deployment with Docker

### Step 1: Prepare Environment

```bash
# Copy backend environment file
cp backend/.env.example backend/.env

# Update backend/.env with your settings:
# - DATABASE_URL (use postgres container)
# - GEMINI_API_KEY
# - SECRET_KEY
```

### Step 2: Build and Run

```bash
cd docker

# Build images
docker-compose build

# Start services
docker-compose up

# Or run in background
docker-compose up -d
```

Access the application:
- Frontend: http://localhost:3000
- Backend: http://localhost:8000
- API Docs: http://localhost:8000/api/docs

### Step 3: Database Initialization

```bash
# Run migrations inside container
docker-compose exec backend alembic upgrade head

# Create initial data (optional)
docker-compose exec backend python -m app.cli init-data
```

## Production Deployment

### Deploy Backend on Render

1. **Create Render Account**
   - Go to render.com
   - Sign up / Log in
   - Connect GitHub

2. **Create Web Service**
   - New > Web Service
   - Connect your repository
   - Select backend directory (./backend)

3. **Configure Service**
   - Name: ai-resume-backend
   - Environment: Python
   - Build Command: `pip install -r requirements.txt`
   - Start Command: `gunicorn -w 4 -k uvicorn.workers.UvicornWorker app.main:app --bind 0.0.0.0:8000`

4. **Set Environment Variables**
   - DATABASE_URL: (use Render PostgreSQL)
   - SECRET_KEY: (generate random string)
   - GEMINI_API_KEY: (your Gemini API key)
   - DEBUG: False

5. **Add PostgreSQL Database**
   - New > PostgreSQL
   - Attach to Web Service

6. **Deploy**
   - Select branch (main)
   - Enable auto-deploy

### Deploy Frontend on Vercel

1. **Create Vercel Account**
   - Go to vercel.com
   - Sign up / Log in
   - Connect GitHub

2. **Import Project**
   - Import Git Repository
   - Select your repository

3. **Configure**
   - Framework: Vite
   - Root Directory: ./frontend
   - Build Command: `npm run build`
   - Output Directory: `dist`

4. **Set Environment Variables**
   - VITE_API_URL: https://your-backend.render.com/api/v1

5. **Deploy**
   - Click Deploy
   - Auto-deploys on push to main

### Using AWS RDS for Database

1. **Create RDS Instance**
   - Service: PostgreSQL 13+
   - Multi-AZ for production
   - Backup retention: 30 days

2. **Configure Security Group**
   - Allow port 5432
   - Set appropriate IP ranges

3. **Update Connection String**
   ```
   postgresql://username:password@endpoint:5432/ai_resume_analyzer
   ```

## CI/CD Pipeline

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Set up Python
        uses: actions/setup-python@v2
        with:
          python-version: '3.12'
      
      - name: Install dependencies
        run: |
          cd backend
          pip install -r requirements.txt
      
      - name: Run tests
        run: |
          cd backend
          pytest

  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      
      - name: Deploy to Render
        run: |
          curl -X POST \
            -H "authorization: Bearer ${{ secrets.RENDER_API_KEY }}" \
            https://api.render.com/v1/services/${{ secrets.RENDER_SERVICE_ID }}/deploys
```

## Monitoring & Maintenance

### Health Checks

```bash
# Check backend health
curl http://localhost:8000/health

# Check API status
curl http://localhost:8000/api

# Check database
psql -h localhost -U postgres -d ai_resume_analyzer -c "SELECT 1"
```

### Logging

Backend logs:
```bash
docker-compose logs -f backend
```

Frontend logs:
```bash
docker-compose logs -f frontend
```

Database logs:
```bash
docker-compose logs -f db
```

### Backup & Recovery

```bash
# Backup database
pg_dump ai_resume_analyzer > backup.sql

# Restore database
psql ai_resume_analyzer < backup.sql

# Automated backups (use cloud provider)
```

## Scaling

### Horizontal Scaling
- Use load balancer (AWS ELB, Render)
- Multiple backend instances
- Connection pooling
- Read replicas for database

### Vertical Scaling
- Increase instance size
- Upgrade database tier
- Increase memory/CPU

### Database Optimization
- Add indexes
- Optimize queries
- Connection pooling
- Cache layer (Redis)

## Security Checklist

- [ ] Change all default passwords
- [ ] Enable HTTPS/SSL
- [ ] Set strong SECRET_KEY
- [ ] Configure CORS properly
- [ ] Enable database encryption
- [ ] Set up firewall rules
- [ ] Enable logging/monitoring
- [ ] Regular security updates
- [ ] Backup strategy in place
- [ ] GDPR compliance ready

## Cost Optimization

1. **Render**
   - Free tier for development
   - Auto-scale based on usage
   - Spot instances for non-critical

2. **Vercel**
   - Free tier for static
   - Pay-as-you-go for functions
   - Serverless pricing

3. **Database**
   - Shared databases for dev
   - Dedicated for production
   - Read replicas as needed

## Troubleshooting

### Backend Connection Issues
```bash
# Check database connectivity
python -c "from app.db.database import engine; engine.connect()"

# Check environment variables
echo $DATABASE_URL
```

### Frontend Build Issues
```bash
# Clear cache
rm -rf node_modules .next
npm install
npm run build
```

### Docker Issues
```bash
# Rebuild images
docker-compose build --no-cache

# Remove unused containers
docker system prune
```

## Post-Deployment

1. **Verify Functionality**
   - Test all features
   - Check API endpoints
   - Verify database operations

2. **Set Up Monitoring**
   - Error tracking (Sentry)
   - Performance monitoring
   - Uptime monitoring

3. **Backup Strategy**
   - Daily database backups
   - Code backups
   - Disaster recovery plan

4. **Documentation**
   - Document deployment process
   - Create runbooks
   - Maintain knowledge base

---

For questions or issues, refer to the main README.md or create an issue on GitHub.

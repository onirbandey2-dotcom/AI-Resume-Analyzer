# Development Guide

## Setup Instructions

### Prerequisites
- Python 3.12+
- Node.js 18+
- PostgreSQL 13+
- Git
- VS Code (recommended)

### Environment Setup

#### 1. Clone the Repository
```bash
git clone <repository-url>
cd "AI Resume Analyzer"
```

#### 2. Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv

# Activate virtual environment
# On Linux/Mac:
source venv/bin/activate
# On Windows:
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env

# Edit .env with your settings
# - DATABASE_URL: PostgreSQL connection string
# - GEMINI_API_KEY: Google Generative AI key
# - SECRET_KEY: Random string for JWT
```

#### 3. Database Setup

```bash
# Create PostgreSQL database
createdb ai_resume_analyzer

# Run migrations
alembic upgrade head
```

#### 4. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create .env file (optional)
# VITE_API_URL=http://localhost:8000/api/v1
```

### Running Development Servers

#### Terminal 1: Backend
```bash
cd backend
source venv/bin/activate  # On Windows: venv\Scripts\activate
python run.py
```
Backend runs on: http://localhost:8000

#### Terminal 2: Frontend
```bash
cd frontend
npm run dev
```
Frontend runs on: http://localhost:3000

### API Documentation

Once backend is running, visit:
- API Docs (Swagger): http://localhost:8000/api/docs
- Alternative Docs (ReDoc): http://localhost:8000/api/redoc

## Development Workflow

### Adding a New Feature

1. **Create Feature Branch**
   ```bash
   git checkout -b feature/feature-name
   ```

2. **Backend Development**
   - Add new model in `app/models/`
   - Create schema in `app/schemas/`
   - Implement service in `app/services/`
   - Add routes in `app/api/routes/`
   - Create migration: `alembic revision --autogenerate -m "message"`

3. **Frontend Development**
   - Create components in `src/components/`
   - Create pages in `src/pages/`
   - Add types in `src/types/`
   - Update API service in `src/services/api.ts`
   - Create hooks in `src/hooks/`

4. **Testing**
   ```bash
   # Backend
   cd backend
   pytest

   # Frontend
   cd frontend
   npm run test
   ```

5. **Push Changes**
   ```bash
   git add .
   git commit -m "Add feature description"
   git push origin feature/feature-name
   ```

## Code Structure Best Practices

### Backend

#### Models (app/models/__init__.py)
```python
class User(Base):
    __tablename__ = "users"
    
    id = Column(Integer, primary_key=True)
    # ... other columns
    
    # Relationships
    resumes = relationship("Resume", back_populates="user")
```

#### Schemas (app/schemas/__init__.py)
```python
class UserCreate(BaseModel):
    email: EmailStr
    password: str
    
    class Config:
        from_attributes = True
```

#### Services (app/services/)
```python
class UserService:
    @staticmethod
    def create_user(db: Session, user_data: UserCreate) -> User:
        # Business logic here
        pass
```

#### Routes (app/api/routes/)
```python
@router.post("/users", response_model=UserResponse)
async def create_user(
    user_data: UserCreate,
    db: Session = Depends(get_db)
):
    return UserService.create_user(db, user_data)
```

### Frontend

#### Components (src/components/)
```typescript
interface ComponentProps {
  prop1: string;
  prop2?: number;
}

export const Component: React.FC<ComponentProps> = ({ prop1, prop2 }) => {
  return <div>{prop1}</div>;
};
```

#### Pages (src/pages/)
```typescript
export const PageName: React.FC = () => {
  const { data, isLoading } = useApi();
  
  return <div>Page content</div>;
};
```

#### Services (src/services/)
```typescript
async function fetchData(): Promise<DataType> {
  const response = await axiosInstance.get('/endpoint');
  return response.data;
}
```

#### Types (src/types/)
```typescript
export interface User {
  id: number;
  email: string;
  // ... other properties
}
```

## Database Migrations

### Create a Migration
```bash
cd backend
alembic revision --autogenerate -m "Description of changes"
```

### Apply Migrations
```bash
alembic upgrade head
```

### Rollback Migration
```bash
alembic downgrade -1
```

### View Migration History
```bash
alembic history
```

## Testing

### Backend Testing
```bash
cd backend

# Run all tests
pytest

# Run specific test
pytest tests/test_users.py

# Run with coverage
pytest --cov=app tests/
```

### Frontend Testing
```bash
cd frontend

# Run tests
npm run test

# Run with coverage
npm run test:coverage
```

## Debugging

### Backend Debugging
- Use VS Code Python debugger
- Add breakpoints
- Use `print()` for quick debugging
- Check logs in console

### Frontend Debugging
- Use React DevTools browser extension
- Use VS Code debugger
- Check browser console for errors
- Use Network tab in DevTools

## Code Quality

### Backend
```bash
# Linting
pylint app/

# Formatting
black app/

# Type checking
mypy app/
```

### Frontend
```bash
# Linting
npm run lint

# Type checking
npm run type-check

# Formatting
npm run format
```

## Useful Commands

### Backend
```bash
# Start development server
python run.py

# Create superuser
python -m app.cli create-user

# Database shell
python -c "from app.db.database import SessionLocal; db = SessionLocal()"

# Check database
psql ai_resume_analyzer
```

### Frontend
```bash
# Development
npm run dev

# Build
npm run build

# Preview build
npm run preview

# Format code
npm run format
```

## Environment Variables

### Backend (.env)
```
DATABASE_URL=postgresql://user:password@localhost:5432/ai_resume_analyzer
SECRET_KEY=your-secret-key-here
ALGORITHM=HS256
ACCESS_TOKEN_EXPIRE_MINUTES=30
GEMINI_API_KEY=your-gemini-api-key
ALLOWED_ORIGINS=http://localhost:3000
DEBUG=True
```

### Frontend (.env)
```
VITE_API_URL=http://localhost:8000/api/v1
```

## Common Issues

### PostgreSQL Connection Error
```
Solution: Ensure PostgreSQL is running and credentials in .env are correct
```

### Module Not Found (Backend)
```
Solution: Ensure virtual environment is activated and all dependencies installed
```

### Port Already in Use
```
# Find process on port 8000
lsof -i :8000
# Kill process
kill -9 <PID>
```

### React Component Not Updating
```
Solution: Check useEffect dependencies, ensure proper state management
```

## Performance Tips

1. Use async/await properly
2. Implement proper pagination
3. Cache API responses
4. Lazy load components
5. Optimize images
6. Use database indexes
7. Monitor with profiling tools

## Documentation

- Keep README.md updated
- Document complex functions
- Use docstrings in Python
- Use JSDoc in TypeScript
- Add comments for complex logic

---

For more information, see the main README.md file.

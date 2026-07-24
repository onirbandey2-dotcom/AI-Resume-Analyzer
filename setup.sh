#!/bin/bash

# Setup script for AI Resume Analyzer

echo "🚀 Setting up AI Resume Analyzer..."

# Backend setup
echo "\n📦 Setting up backend..."
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt

# Copy env file
if [ ! -f .env ]; then
    cp .env.example .env
    echo "⚠️  Created .env file. Please update it with your credentials."
fi

# Create uploads directory
mkdir -p uploads

# Frontend setup
echo "\n🎨 Setting up frontend..."
cd ../frontend
npm install

echo "\n✅ Setup complete!"
echo "\nTo start development:"
echo "1. Backend: cd backend && source venv/bin/activate && python run.py"
echo "2. Frontend: cd frontend && npm run dev"
echo "\nOr use Docker:"
echo "docker-compose -f docker/docker-compose.yml up"

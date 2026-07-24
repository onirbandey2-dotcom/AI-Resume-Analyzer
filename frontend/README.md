# AI Resume Analyzer Frontend

Modern React frontend for the AI Resume Analyzer application.

## Features

- Resume upload and analysis
- ATS score calculation  
- Job description matching
- AI-powered suggestions
- Interview preparation
- Career roadmap
- Dark mode support

## Getting Started

### Prerequisites
- Node.js 16+
- npm or yarn

### Installation

```bash
cd frontend
npm install
```

### Development

```bash
npm run dev
```

The application will run on http://localhost:3000

### Build

```bash
npm run build
```

## Project Structure

```
src/
├── components/      # Reusable UI components
├── pages/          # Page components
├── services/       # API services
├── hooks/          # Custom React hooks
├── types/          # TypeScript types
├── context/        # State management (Zustand)
├── styles/         # Global styles
└── App.tsx         # Main app component
```

## Technologies

- React 19
- TypeScript
- Tailwind CSS
- Framer Motion
- React Router
- React Query
- Axios
- Chart.js

## Environment Variables

Create a `.env` file:

```
VITE_API_URL=http://localhost:8000/api/v1
```

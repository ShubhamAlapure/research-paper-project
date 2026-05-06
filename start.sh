#!/bin/bash

# Function to stop background processes on exit
cleanup() {
    echo "Stopping servers..."
    kill $FRONTEND_PID $BACKEND_PID
    exit
}

trap cleanup SIGINT SIGTERM

echo "Starting AI Research Assistant SaaS Platform..."

# Start Backend
echo "Starting FastAPI Backend..."
cd backend
source venv/bin/activate
uvicorn app.main:app --reload --port 8000 &
BACKEND_PID=$!
cd ..

# Start Frontend
echo "Starting Next.js Frontend..."
cd frontend
npm run dev &
FRONTEND_PID=$!
cd ..

echo "------------------------------------------------"
echo "Frontend: http://localhost:3000"
echo "Backend:  http://localhost:8000"
echo "------------------------------------------------"

# Keep script running
wait

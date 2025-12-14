#!/bin/bash

echo "Starting Retail Media Creative Tool - Development Mode"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "ERROR: Node.js is not installed"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

# Check if MongoDB is running (optional check)
echo "Checking MongoDB connection..."
echo "NOTE: Make sure MongoDB is running on localhost:27017"
echo ""

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
    echo "Installing frontend dependencies..."
    npm install
fi

if [ ! -d "backend/node_modules" ]; then
    echo "Installing backend dependencies..."
    cd backend
    npm run install:all
    cd ..
fi

# Start backend services in background
echo "Starting backend services..."
cd backend
npm run start:all &
BACKEND_PID=$!
cd ..

# Wait a bit for services to start
sleep 5

# Start frontend
echo "Starting frontend..."
npm run dev &
FRONTEND_PID=$!

echo ""
echo "========================================"
echo "Development servers started!"
echo "========================================"
echo "Frontend: http://localhost:5173"
echo "Backend Services:"
echo "  - Project API: http://localhost:3001"
echo "  - Asset API: http://localhost:3000"
echo "  - Validation API: http://localhost:3002"
echo "  - AI Core: http://localhost:3003"
echo "  - Rendering API: http://localhost:3004"
echo "  - Publishing API: http://localhost:3005"
echo "  - Analytics API: http://localhost:3006"
echo "========================================"
echo ""
echo "Press Ctrl+C to stop all services"

# Wait for user interrupt
trap "kill $BACKEND_PID $FRONTEND_PID 2>/dev/null; exit" INT TERM
wait


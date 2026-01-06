#!/bin/bash

# VAKEM Logistics - Start Server Script

echo "Starting VAKEM Logistics Server..."

# Navigate to server directory
cd "$(dirname "$0")/../server" || exit

# Check if .env exists
if [ ! -f .env ]; then
    echo "Error: .env file not found!"
    echo "Please copy .env.example to .env and configure it."
    exit 1
fi

# Check if node_modules exists
if [ ! -d node_modules ]; then
    echo "Installing dependencies..."
    npm install
fi

# Start the server
if [ "$1" == "dev" ]; then
    echo "Starting in development mode..."
    npm run dev
else
    echo "Starting in production mode..."
    npm start
fi

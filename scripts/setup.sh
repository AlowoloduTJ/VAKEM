#!/bin/bash

# VAKEM Logistics - Setup Script

echo "========================================="
echo "VAKEM Logistics Setup"
echo "========================================="

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "Error: Node.js is not installed!"
    echo "Please install Node.js v16 or higher from https://nodejs.org"
    exit 1
fi

NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 16 ]; then
    echo "Error: Node.js version 16 or higher is required!"
    exit 1
fi

echo "✓ Node.js version: $(node -v)"

# Check npm
if ! command -v npm &> /dev/null; then
    echo "Error: npm is not installed!"
    exit 1
fi

echo "✓ npm version: $(npm -v)"

# Check database
if [ "$DB_TYPE" == "postgres" ] || [ -z "$DB_TYPE" ]; then
    if ! command -v psql &> /dev/null; then
        echo "Warning: PostgreSQL client not found. Database operations may fail."
    else
        echo "✓ PostgreSQL client found"
    fi
elif [ "$DB_TYPE" == "mysql" ]; then
    if ! command -v mysql &> /dev/null; then
        echo "Warning: MySQL client not found. Database operations may fail."
    else
        echo "✓ MySQL client found"
    fi
fi

# Install server dependencies
echo ""
echo "Installing server dependencies..."
cd server || exit 1
if [ ! -f .env ]; then
    echo "Creating .env file from .env.example..."
    cp .env.example .env
    echo "⚠ Please configure .env file with your settings"
fi

npm install
if [ $? -ne 0 ]; then
    echo "Error: Failed to install server dependencies"
    exit 1
fi

echo "✓ Server dependencies installed"

# Install client dependencies
echo ""
echo "Installing client dependencies..."
cd ../client || exit 1
if [ ! -f .env ]; then
    echo "Creating .env file from .env.example..."
    cp .env.example .env
fi

npm install
if [ $? -ne 0 ]; then
    echo "Error: Failed to install client dependencies"
    exit 1
fi

echo "✓ Client dependencies installed"

# Create necessary directories
echo ""
echo "Creating necessary directories..."
cd .. || exit 1
mkdir -p database/backups
mkdir -p uploads/documents
mkdir -p uploads/receipts
mkdir -p uploads/employee-docs
mkdir -p logs/access
mkdir -p logs/error
mkdir -p logs/audit

echo "✓ Directories created"

# Run database migrations
echo ""
read -p "Run database migrations? (y/n) " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    cd server || exit 1
    npm run migrate
    if [ $? -eq 0 ]; then
        echo "✓ Database migrations completed"
        
        read -p "Seed initial data? (y/n) " -n 1 -r
        echo
        if [[ $REPLY =~ ^[Yy]$ ]]; then
            npm run seed
            if [ $? -eq 0 ]; then
                echo "✓ Database seeded"
            fi
        fi
    else
        echo "⚠ Database migrations failed. Please check your database configuration."
    fi
    cd ..
fi

echo ""
echo "========================================="
echo "Setup completed!"
echo "========================================="
echo ""
echo "Next steps:"
echo "1. Configure .env files in server/ and client/ directories"
echo "2. Ensure database is running and accessible"
echo "3. Start the server: ./scripts/start-server.sh"
echo "4. Start the client: cd client && npm start"
echo ""

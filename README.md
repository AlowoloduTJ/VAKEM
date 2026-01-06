# VAKEM LOGISTICS LIMITED - Enterprise Management System

A comprehensive ERP system for managing warehouse operations, production, ledger, HR, audit, and administrative functions.

## Features

- **Warehouse Management**: Inventory tracking, bulk purchases, stock transfers, supplier management
- **Production Management**: Production orders, material requisitions, work in progress, quality control
- **Ledger Management**: Client/customer ledgers, office divisions, expenses, reimbursements, general ledger
- **HR Management**: Employee management, attendance, leave, payroll
- **Audit & Compliance**: Complete audit trails, compliance tracking, review management
- **Admin Panel**: User management, roles, permissions, system settings
- **Automated Backups**: Every 30 minutes
- **Notifications**: Email and SMS alerts for material/product readiness
- **Data Import**: Support for .xlsx, .xls, .docx files
- **Document Upload**: Support for .jpeg, .pdf, .png, .jpg files

## Tech Stack

- **Frontend**: React, React Router, Axios
- **Backend**: Node.js, Express.js
- **Database**: PostgreSQL/MySQL
- **Authentication**: JWT
- **File Upload**: Multer
- **Email**: Nodemailer
- **SMS**: Twilio/Similar service
- **Backup**: Automated database backups

## Installation

### Prerequisites
- Node.js (v16 or higher)
- PostgreSQL/MySQL
- npm or yarn

### Quick Setup

**Windows:**
```bash
scripts\setup.bat
```

**Linux/Mac:**
```bash
chmod +x scripts/*.sh
./scripts/setup.sh
```

### Manual Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   cd server && npm install
   cd ../client && npm install
   ```

3. Configure environment variables:
   - Copy `.env.example` to `.env` in both `server/` and `client/` directories
   - Update database credentials, email settings, SMS settings, etc.

4. Run database migrations:
   ```bash
   cd server
   npm run migrate
   npm run seed
   ```

5. Start the application:
   ```bash
   # Start server
   scripts\start-server.bat    # Windows
   ./scripts/start-server.sh   # Linux/Mac

   # Or manually:
   cd server && npm start

   # Start client (in another terminal)
   cd client && npm start
   ```

## Project Structure

```
VAKEM/
├── client/          # React frontend application
├── server/          # Node.js backend application
├── database/        # Database migrations and seeds
├── docs/            # Documentation
├── scripts/         # Setup and utility scripts
├── logs/            # Application logs
└── uploads/         # Uploaded files
```

## Documentation

See the `docs/` directory for detailed documentation:
- API documentation
- User guides
- Technical documentation
- Setup procedures

## Scripts

- `scripts/setup.sh` / `scripts/setup.bat` - Initial setup and dependency installation
- `scripts/start-server.sh` / `scripts/start-server.bat` - Start the server
- `scripts/backup-database.sh` / `scripts/backup-database.bat` - Manual database backup
- `scripts/network-config.sh` - Network configuration check

## Documentation

Comprehensive documentation is available in the `docs/` directory:
- **API Documentation** (`docs/api/`) - Complete API endpoint documentation
- **User Guides** (`docs/user-guides/`) - Step-by-step user guides for each module
- **Technical Documentation** (`docs/technical/`) - Architecture, security, and setup guides

## License

PROPRIETARY - VAKEM LOGISTICS LIMITED

See LICENSE file for details.

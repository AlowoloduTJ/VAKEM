# VAKEM Logistics - Backend Server

Enterprise Management System backend server built with Node.js and Express.

## Features

- RESTful API architecture
- JWT-based authentication
- Role-based access control (RBAC)
- Comprehensive audit trails
- Automated database backups (every 30 minutes)
- Email and SMS notifications
- File upload support (.xlsx, .xls, .docx, .jpeg, .pdf, .png, .jpg)
- Network validation (Internet/Intranet)
- Rate limiting and security middleware

## Tech Stack

- **Runtime**: Node.js (v16+)
- **Framework**: Express.js
- **ORM**: Sequelize
- **Database**: PostgreSQL/MySQL
- **Authentication**: JWT
- **File Upload**: Multer
- **Email**: Nodemailer
- **SMS**: Twilio
- **Validation**: express-validator, Joi
- **Logging**: Winston
- **Scheduling**: node-cron

## Installation

1. Install dependencies:
```bash
npm install
```

2. Configure environment variables:
```bash
cp .env.example .env
# Edit .env with your configuration
```

3. Run database migrations:
```bash
npm run migrate
```

4. Seed initial data:
```bash
npm run seed
```

5. Start the server:
```bash
# Development
npm run dev

# Production
npm start
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `POST /api/auth/register` - User registration
- `POST /api/auth/reset-password` - Password reset

### Warehouse
- `GET /api/warehouse/inventory` - Get all inventory
- `POST /api/warehouse/inventory` - Create inventory item
- `GET /api/warehouse/inventory/:id` - Get inventory by ID
- `PUT /api/warehouse/inventory/:id` - Update inventory
- `DELETE /api/warehouse/inventory/:id` - Delete inventory

### Production
- `GET /api/production/orders` - Get all production orders
- `POST /api/production/orders` - Create production order
- `GET /api/production/requisitions` - Get material requisitions

### Ledger
- `GET /api/ledger/clients` - Get all clients
- `POST /api/ledger/clients` - Create client
- `GET /api/ledger/customers` - Get all customers
- `POST /api/ledger/customers` - Create customer

### HR
- `GET /api/hr/employees` - Get all employees
- `POST /api/hr/employees` - Create employee
- `GET /api/hr/attendance` - Get attendance records

### Audit
- `GET /api/audit/trails` - Get audit trails
- `GET /api/audit/reports` - Get audit reports

### Admin
- `GET /api/admin/users` - Get all users
- `POST /api/admin/users` - Create user
- `GET /api/admin/settings` - Get system settings

## Database Migrations

Run migrations:
```bash
npm run migrate
```

## Scheduled Jobs

- **Backup Job**: Runs every 30 minutes
- **Report Generation**: Daily at 6 AM
- **Session Cleanup**: Daily at 2 AM
- **Audit Archive**: Monthly on 1st at 3 AM
- **Notifications**: Hourly for low stock alerts

## Security

- Helmet.js for security headers
- CORS configuration
- Rate limiting
- Input validation
- SQL injection prevention (Sequelize)
- XSS protection
- Network validation

## Logging

Logs are stored in:
- `./logs/access/` - Access logs
- `./logs/error/` - Error logs
- `./logs/audit/` - Audit logs

## Backup

Automated backups are stored in:
- `./database/backups/`

Backups run every 30 minutes and are retained for 30 days by default.

## License

PROPRIETARY - VAKEM LOGISTICS LIMITED

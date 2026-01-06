# VAKEM Logistics - Frontend Application

React-based frontend application for the VAKEM Logistics Enterprise Management System.

## Features

- **Modern React Architecture**: Built with React 18+ and functional components
- **Routing**: React Router for navigation
- **State Management**: Context API for global state
- **API Integration**: Axios for backend communication
- **Responsive Design**: Mobile-friendly UI
- **Component Library**: Reusable components for common UI patterns

## Project Structure

```
client/
├── public/                 # Static assets
│   ├── index.html         # HTML template
│   ├── manifest.json      # PWA manifest
│   └── assets/            # Images, fonts, etc.
│
├── src/
│   ├── components/        # React components
│   │   ├── common/        # Reusable UI components
│   │   ├── auth/          # Authentication components
│   │   ├── dashboard/     # Dashboard components
│   │   ├── warehouse/     # Warehouse module
│   │   ├── production/    # Production module
│   │   ├── ledger/        # Ledger module
│   │   ├── hr/            # HR module
│   │   ├── audit/         # Audit module
│   │   └── admin/         # Admin module
│   │
│   ├── pages/             # Page components
│   ├── context/           # React Context providers
│   ├── hooks/             # Custom React hooks
│   ├── services/          # API service functions
│   ├── styles/            # Global styles
│   ├── App.jsx            # Main app component
│   └── index.js           # Entry point
│
└── package.json           # Dependencies
```

## Installation

```bash
npm install
```

## Development

```bash
npm start
```

Runs the app in development mode at [http://localhost:3000](http://localhost:3000)

## Build

```bash
npm run build
```

Builds the app for production to the `build` folder.

## Components Overview

### Common Components
- `Header.jsx` - Application header
- `Sidebar.jsx` - Navigation sidebar
- `Footer.jsx` - Application footer
- `Navbar.jsx` - Top navigation bar
- `LoadingSpinner.jsx` - Loading indicator
- `Modal.jsx` - Modal dialog
- `Table.jsx` - Data table
- `Pagination.jsx` - Pagination controls
- `SearchBar.jsx` - Search input
- `FilterDropdown.jsx` - Filter dropdown
- `DatePicker.jsx` - Date picker
- `AlertMessage.jsx` - Alert messages
- `ConfirmDialog.jsx` - Confirmation dialog
- `PrintButton.jsx` - Print button

### Module Components

#### Warehouse (16 components)
- Dashboard, Inventory management, Bulk purchases, Suppliers, Stock transfers, Reports

#### Production (14 components)
- Dashboard, Production orders, Material requisitions, WIP tracking, Quality control, Reports

#### Ledger (49 components)
- Client ledger (9 components)
- Customer ledger (9 components)
- Office divisions (7 components)
- Office expenses (8 components)
- Reimbursements (9 components)
- General ledger (7 components)

#### HR (26 components)
- Employees (5 components)
- Attendance (4 components)
- Leave (4 components)
- Payroll (6 components)
- Departments (3 components)
- Reports (3 components)

#### Audit (19 components)
- Trails (6 components)
- Reports (5 components)
- Reviews (4 components)
- Compliance (3 components)

#### Admin (25 components)
- Users (5 components)
- Roles (4 components)
- Settings (6 components)
- Approvals (4 components)
- Data Management (4 components)

## Context Providers

- `AuthContext.js` - Authentication state
- `NotificationContext.js` - Notification management
- `ThemeContext.js` - Theme management
- `PermissionContext.js` - Permission checking

## Custom Hooks

- `useAuth.js` - Authentication hook
- `usePermissions.js` - Permission checking
- `useFetch.js` - Data fetching
- `useForm.js` - Form management
- `useTable.js` - Table management
- `usePagination.js` - Pagination logic
- `useDebounce.js` - Debouncing values
- `useLocalStorage.js` - Local storage
- `useSessionTimeout.js` - Session timeout
- `useNetworkStatus.js` - Network status

## API Services

- `api.js` - Axios instance configuration
- `authService.js` - Authentication API calls
- `warehouseService.js` - Warehouse API calls
- `productionService.js` - Production API calls
- `ledgerService.js` - Ledger API calls
- `hrService.js` - HR API calls
- `auditService.js` - Audit API calls
- `adminService.js` - Admin API calls

## Styling

- Global styles in `src/styles/globals.css`
- Component-specific CSS files alongside each component
- Responsive design with mobile-first approach

## Environment Variables

Create a `.env` file in the client directory:

```
REACT_APP_API_URL=http://localhost:5000/api
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

PROPRIETARY - VAKEM LOGISTICS LIMITED

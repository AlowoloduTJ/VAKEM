# Human Resources API

## Employees

### GET /api/hr/employees
Get all employees.

**Query Parameters:**
- `departmentId` - Filter by department
- `status` - Filter by status
- `search` - Search term

### POST /api/hr/employees
Create employee.

**Request Body:**
```json
{
  "employeeNumber": "EMP-001",
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@vakem.com",
  "phone": "+1234567890",
  "departmentId": "department-uuid",
  "position": "Manager",
  "hireDate": "2024-01-01"
}
```

### GET /api/hr/employees/:id
Get employee by ID.

### PUT /api/hr/employees/:id
Update employee.

## Attendance

### GET /api/hr/attendance
Get attendance records.

**Query Parameters:**
- `employeeId` - Filter by employee
- `startDate` - Start date
- `endDate` - End date

### POST /api/hr/attendance
Mark attendance.

**Request Body:**
```json
{
  "employeeId": "employee-uuid",
  "status": "present",
  "checkInTime": "2024-01-15T08:00:00Z",
  "checkOutTime": "2024-01-15T17:00:00Z"
}
```

### GET /api/hr/attendance/report
Get attendance report.

## Leave

### GET /api/hr/leave
Get leave requests.

### POST /api/hr/leave
Create leave request.

**Request Body:**
```json
{
  "employeeId": "employee-uuid",
  "leaveTypeId": "leave-type-uuid",
  "startDate": "2024-02-01",
  "endDate": "2024-02-05",
  "reason": "Annual vacation"
}
```

### PUT /api/hr/leave/:id/approve
Approve leave request.

### PUT /api/hr/leave/:id/reject
Reject leave request.

### GET /api/hr/leave/balance/:employeeId
Get leave balance for employee.

## Payroll

### GET /api/hr/payroll
Get payroll records.

### POST /api/hr/payroll/process
Process payroll.

**Request Body:**
```json
{
  "payPeriod": "2024-01",
  "payDate": "2024-02-01",
  "employees": ["employee-uuid-1", "employee-uuid-2"]
}
```

### GET /api/hr/payroll/history
Get payroll history.

## Departments

### GET /api/hr/departments
Get all departments.

### POST /api/hr/departments
Create department.

**Request Body:**
```json
{
  "name": "Warehouse",
  "code": "WH",
  "description": "Warehouse operations"
}
```

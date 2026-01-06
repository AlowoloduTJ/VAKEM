# Administration API

## Users

### GET /api/admin/users
Get all users.

**Query Parameters:**
- `page` - Page number
- `limit` - Items per page
- `search` - Search term
- `status` - Filter by status

### POST /api/admin/users
Create user.

**Request Body:**
```json
{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "password123",
  "roleId": "role-uuid",
  "status": "active"
}
```

### GET /api/admin/users/:id
Get user by ID.

### PUT /api/admin/users/:id
Update user.

### DELETE /api/admin/users/:id
Delete user.

### GET /api/admin/users/:id/permissions
Get user permissions.

### PUT /api/admin/users/:id/permissions
Update user permissions.

**Request Body:**
```json
{
  "permissionIds": ["permission-uuid-1", "permission-uuid-2"]
}
```

## Roles

### GET /api/admin/roles
Get all roles.

### POST /api/admin/roles
Create role.

**Request Body:**
```json
{
  "name": "Manager",
  "description": "Department manager role"
}
```

### GET /api/admin/roles/:id
Get role by ID.

### PUT /api/admin/roles/:id
Update role.

### DELETE /api/admin/roles/:id
Delete role.

### GET /api/admin/roles/:id/permissions
Get role permissions.

### PUT /api/admin/roles/:id/permissions
Update role permissions.

## Settings

### GET /api/admin/settings
Get system settings.

### PUT /api/admin/settings
Update system settings.

**Request Body:**
```json
{
  "systemName": "VAKEM Logistics",
  "timezone": "Africa/Lagos",
  "sessionTimeout": 30
}
```

### GET /api/admin/settings/company
Get company profile.

### PUT /api/admin/settings/company
Update company profile.

### GET /api/admin/settings/email
Get email settings.

### PUT /api/admin/settings/email
Update email settings.

### GET /api/admin/settings/backup
Get backup settings.

### PUT /api/admin/settings/backup
Update backup settings.

## Approvals

### GET /api/admin/approvals/pending
Get pending approvals.

### POST /api/admin/approvals/:id/approve
Approve request.

**Request Body:**
```json
{
  "comments": "Approved"
}
```

### POST /api/admin/approvals/:id/reject
Reject request.

**Request Body:**
```json
{
  "reason": "Rejection reason"
}
```

### GET /api/admin/approvals/workflow
Get approval workflow.

### PUT /api/admin/approvals/workflow
Update approval workflow.

### GET /api/admin/approvals/history
Get approval history.

## Data Management

### POST /api/admin/data/import
Import data from file.

**Request:**
- `Content-Type: multipart/form-data`
- `file` - File to import (.xlsx, .xls, .docx)
- `type` - Import type (inventory, employees, etc.)

### GET /api/admin/data/export
Export data.

**Query Parameters:**
- `type` - Export type
- `format` - Format (excel, csv)
- `startDate` - Start date
- `endDate` - End date

### POST /api/admin/data/backup
Create manual backup.

### GET /api/admin/data/backups
Get all backups.

### POST /api/admin/data/restore/:backupId
Restore from backup.

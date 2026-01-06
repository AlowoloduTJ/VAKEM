# Audit & Compliance API

## Audit Trails

### GET /api/audit/trails
Get audit trails.

**Query Parameters:**
- `userId` - Filter by user
- `action` - Filter by action
- `entity` - Filter by entity type
- `startDate` - Start date
- `endDate` - End date
- `page` - Page number
- `limit` - Items per page

**Response:**
```json
{
  "success": true,
  "data": {
    "items": [...],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 100
    }
  }
}
```

### GET /api/audit/trails/:id
Get audit trail by ID.

### GET /api/audit/users/:userId/activity
Get user activity log.

### GET /api/audit/system/activity
Get system activity log.

### GET /api/audit/login-history
Get login history.

## Audit Reports

### GET /api/audit/reports
Get audit reports overview.

### GET /api/audit/reports/compliance
Get compliance report.

**Query Parameters:**
- `startDate` - Start date
- `endDate` - End date

**Response:**
```json
{
  "success": true,
  "data": {
    "overallScore": 95,
    "compliantItems": 19,
    "nonCompliantItems": 1,
    "totalItems": 20,
    "categories": [...]
  }
}
```

### GET /api/audit/reports/exceptions
Get exception report.

### GET /api/audit/reports/reconciliation
Get reconciliation report.

### GET /api/audit/reports/anomalies
Get anomaly detection report.

## Audit Reviews

### GET /api/audit/reviews/pending
Get pending reviews.

### GET /api/audit/reviews/:id
Get review by ID.

### POST /api/audit/reviews/:id/comments
Add comment to review.

**Request Body:**
```json
{
  "comment": "Review comment text"
}
```

### GET /api/audit/reviews/history
Get review history.

## Compliance

### GET /api/audit/compliance/checklist
Get compliance checklist.

**Response:**
```json
{
  "success": true,
  "data": [
    {
      "id": "uuid",
      "category": "Security",
      "description": "Data encryption enabled",
      "compliant": true,
      "lastCheckedDate": "2024-01-15"
    }
  ]
}
```

### PUT /api/audit/compliance/checklist/:id
Update compliance item.

**Request Body:**
```json
{
  "compliant": true,
  "notes": "Verified compliance"
}
```

### GET /api/audit/compliance/policies
Get policy documents.

### GET /api/audit/compliance/calendar
Get compliance calendar.

**Query Parameters:**
- `month` - Month (1-12)
- `year` - Year

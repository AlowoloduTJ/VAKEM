# Production Management API

## Production Orders

### GET /api/production/orders
Get all production orders.

**Query Parameters:**
- `status` - Filter by status
- `startDate` - Filter by start date
- `endDate` - Filter by end date

### POST /api/production/orders
Create production order.

**Request Body:**
```json
{
  "orderNumber": "PO-001",
  "productName": "Product A",
  "quantity": 100,
  "unit": "pcs",
  "plannedStartDate": "2024-01-20",
  "plannedCompletionDate": "2024-01-25"
}
```

## Material Requisitions

### GET /api/production/requisitions
Get all material requisitions.

### POST /api/production/requisitions
Create material requisition.

**Request Body:**
```json
{
  "requisitionNumber": "MR-001",
  "productionOrderId": "order-uuid",
  "items": [
    {
      "inventoryId": "inventory-uuid",
      "quantity": 50,
      "unit": "kg"
    }
  ]
}
```

### PUT /api/production/requisitions/:id/approve
Approve material requisition.

### PUT /api/production/requisitions/:id/reject
Reject material requisition.

**Request Body:**
```json
{
  "reason": "Insufficient inventory"
}
```

## Work In Progress

### GET /api/production/wip
Get all work in progress items.

## Quality Control

### GET /api/production/quality-control
Get all quality control records.

### POST /api/production/quality-control
Create quality control record.

**Request Body:**
```json
{
  "productionOrderId": "order-uuid",
  "testType": "Visual Inspection",
  "quantityTested": 100,
  "quantityPassed": 95,
  "quantityFailed": 5
}
```

## Production Schedules

### GET /api/production/schedules
Get production schedules.

### POST /api/production/schedules
Create production schedule.

## Wastage

### GET /api/production/wastage
Get wastage records.

### POST /api/production/wastage
Record wastage.

**Request Body:**
```json
{
  "productionOrderId": "order-uuid",
  "materialId": "inventory-uuid",
  "quantity": 5,
  "unit": "kg",
  "wastageType": "normal",
  "reason": "Normal production wastage"
}
```

# Warehouse Management API

## Inventory

### GET /api/warehouse/inventory
Get all inventory items.

**Query Parameters:**
- `page` - Page number (default: 1)
- `limit` - Items per page (default: 10)
- `search` - Search term
- `status` - Filter by status (in_stock, low_stock, out_of_stock)

**Response:**
```json
{
  "success": true,
  "data": {
    "items": [...],
    "pagination": {
      "page": 1,
      "limit": 10,
      "total": 100,
      "pages": 10
    }
  }
}
```

### POST /api/warehouse/inventory
Create new inventory item.

**Request Body:**
```json
{
  "name": "Raw Material A",
  "code": "RM-001",
  "categoryId": "category-uuid",
  "quantity": 100,
  "unit": "kg",
  "unitPrice": 50.00,
  "reorderLevel": 20,
  "location": "Warehouse A"
}
```

### GET /api/warehouse/inventory/:id
Get inventory item by ID.

### PUT /api/warehouse/inventory/:id
Update inventory item.

### DELETE /api/warehouse/inventory/:id
Delete inventory item.

## Bulk Purchases

### GET /api/warehouse/bulk-purchases
Get all bulk purchases.

### POST /api/warehouse/bulk-purchases
Create bulk purchase order.

**Request Body:**
```json
{
  "purchaseNumber": "BP-001",
  "supplierId": "supplier-uuid",
  "purchaseDate": "2024-01-15",
  "items": [
    {
      "inventoryId": "inventory-uuid",
      "quantity": 100,
      "unitPrice": 50.00
    }
  ]
}
```

## Stock Transfers

### GET /api/warehouse/stock-transfers
Get all stock transfers.

### POST /api/warehouse/stock-transfers
Create stock transfer request.

**Request Body:**
```json
{
  "inventoryId": "inventory-uuid",
  "quantity": 50,
  "sourceLocation": "Warehouse A",
  "destinationLocation": "Warehouse B"
}
```

## Suppliers

### GET /api/warehouse/suppliers
Get all suppliers.

### POST /api/warehouse/suppliers
Create supplier.

**Request Body:**
```json
{
  "name": "Supplier ABC",
  "contactPerson": "John Doe",
  "email": "supplier@example.com",
  "phone": "+1234567890",
  "address": "123 Supplier St"
}
```

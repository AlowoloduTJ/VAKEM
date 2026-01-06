import api from './api';

export const warehouseService = {
  // Inventory
  getInventory: async (params = {}) => {
    return await api.get('/warehouse/inventory', { params });
  },

  getInventoryById: async (id) => {
    return await api.get(`/warehouse/inventory/${id}`);
  },

  createInventory: async (data) => {
    return await api.post('/warehouse/inventory', data);
  },

  updateInventory: async (id, data) => {
    return await api.put(`/warehouse/inventory/${id}`, data);
  },

  deleteInventory: async (id) => {
    return await api.delete(`/warehouse/inventory/${id}`);
  },

  getLowStockItems: async () => {
    return await api.get('/warehouse/inventory/low-stock');
  },

  getInventoryMovements: async (id, params = {}) => {
    return await api.get(`/warehouse/inventory/${id}/movements`, { params });
  },

  // Suppliers
  getSuppliers: async (params = {}) => {
    return await api.get('/warehouse/suppliers', { params });
  },

  getSupplierById: async (id) => {
    return await api.get(`/warehouse/suppliers/${id}`);
  },

  createSupplier: async (data) => {
    return await api.post('/warehouse/suppliers', data);
  },

  updateSupplier: async (id, data) => {
    return await api.put(`/warehouse/suppliers/${id}`, data);
  },

  deleteSupplier: async (id) => {
    return await api.delete(`/warehouse/suppliers/${id}`);
  },

  // Bulk Purchases
  getBulkPurchases: async (params = {}) => {
    return await api.get('/warehouse/bulk-purchases', { params });
  },

  getBulkPurchaseById: async (id) => {
    return await api.get(`/warehouse/bulk-purchases/${id}`);
  },

  createBulkPurchase: async (data) => {
    return await api.post('/warehouse/bulk-purchases', data);
  },

  updateBulkPurchase: async (id, data) => {
    return await api.put(`/warehouse/bulk-purchases/${id}`, data);
  },

  deleteBulkPurchase: async (id) => {
    return await api.delete(`/warehouse/bulk-purchases/${id}`);
  },

  // Stock Transfers
  getStockTransfers: async (params = {}) => {
    return await api.get('/warehouse/stock-transfers', { params });
  },

  getStockTransferById: async (id) => {
    return await api.get(`/warehouse/stock-transfers/${id}`);
  },

  createStockTransfer: async (data) => {
    return await api.post('/warehouse/stock-transfers', data);
  },

  updateStockTransfer: async (id, data) => {
    return await api.put(`/warehouse/stock-transfers/${id}`, data);
  },

  deleteStockTransfer: async (id) => {
    return await api.delete(`/warehouse/stock-transfers/${id}`);
  }
};

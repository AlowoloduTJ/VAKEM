import api from './api';

export const productionService = {
  // Production Orders
  getProductionOrders: async (params = {}) => {
    return await api.get('/production/orders', { params });
  },

  getProductionOrderById: async (id) => {
    return await api.get(`/production/orders/${id}`);
  },

  createProductionOrder: async (data) => {
    return await api.post('/production/orders', data);
  },

  updateProductionOrder: async (id, data) => {
    return await api.put(`/production/orders/${id}`, data);
  },

  deleteProductionOrder: async (id) => {
    return await api.delete(`/production/orders/${id}`);
  },

  // Material Requisitions
  getMaterialRequisitions: async (params = {}) => {
    return await api.get('/production/requisitions', { params });
  },

  getMaterialRequisitionById: async (id) => {
    return await api.get(`/production/requisitions/${id}`);
  },

  createMaterialRequisition: async (data) => {
    return await api.post('/production/requisitions', data);
  },

  approveMaterialRequisition: async (id, data) => {
    return await api.post(`/production/requisitions/${id}/approve`, data);
  },

  // Finished Goods
  getFinishedGoods: async (params = {}) => {
    return await api.get('/production/finished-goods', { params });
  },

  getFinishedGoodsById: async (id) => {
    return await api.get(`/production/finished-goods/${id}`);
  },

  createFinishedGoods: async (data) => {
    return await api.post('/production/finished-goods', data);
  }
};

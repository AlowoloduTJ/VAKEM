import api from './api';

export const auditService = {
  // Audit Trails
  getAuditTrails: async (params = {}) => {
    return await api.get('/audit/trails', { params });
  },

  getAuditTrailById: async (id) => {
    return await api.get(`/audit/trails/${id}`);
  },

  getUserActivityLog: async (userId, params = {}) => {
    return await api.get(`/audit/users/${userId}/activity`, { params });
  },

  getSystemActivityLog: async (params = {}) => {
    return await api.get('/audit/system/activity', { params });
  },

  getLoginHistory: async (params = {}) => {
    return await api.get('/audit/login-history', { params });
  },

  // Audit Reports
  getAuditReports: async (params = {}) => {
    return await api.get('/audit/reports', { params });
  },

  getComplianceReport: async (params = {}) => {
    return await api.get('/audit/reports/compliance', { params });
  },

  getExceptionReport: async (params = {}) => {
    return await api.get('/audit/reports/exceptions', { params });
  },

  getReconciliationReport: async (params = {}) => {
    return await api.get('/audit/reports/reconciliation', { params });
  },

  getAnomalyDetection: async (params = {}) => {
    return await api.get('/audit/reports/anomalies', { params });
  },

  // Reviews
  getPendingReviews: async () => {
    return await api.get('/audit/reviews/pending');
  },

  getReviewById: async (id) => {
    return await api.get(`/audit/reviews/${id}`);
  },

  addReviewComment: async (id, data) => {
    return await api.post(`/audit/reviews/${id}/comments`, data);
  },

  getReviewHistory: async (params = {}) => {
    return await api.get('/audit/reviews/history', { params });
  },

  // Compliance
  getComplianceChecklist: async () => {
    return await api.get('/audit/compliance/checklist');
  },

  updateComplianceItem: async (id, data) => {
    return await api.put(`/audit/compliance/checklist/${id}`, data);
  },

  getPolicyDocuments: async () => {
    return await api.get('/audit/compliance/policies');
  },

  getComplianceCalendar: async (params = {}) => {
    return await api.get('/audit/compliance/calendar', { params });
  }
};

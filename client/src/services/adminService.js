import api from './api';

export const adminService = {
  // Users
  getUsers: async (params = {}) => {
    return await api.get('/admin/users', { params });
  },

  getUserById: async (id) => {
    return await api.get(`/admin/users/${id}`);
  },

  createUser: async (data) => {
    return await api.post('/admin/users', data);
  },

  updateUser: async (id, data) => {
    return await api.put(`/admin/users/${id}`, data);
  },

  deleteUser: async (id) => {
    return await api.delete(`/admin/users/${id}`);
  },

  getUserPermissions: async (id) => {
    return await api.get(`/admin/users/${id}/permissions`);
  },

  updateUserPermissions: async (id, data) => {
    return await api.put(`/admin/users/${id}/permissions`, data);
  },

  getUserActivityLog: async (id, params = {}) => {
    return await api.get(`/admin/users/${id}/activity`, { params });
  },

  // Roles
  getRoles: async (params = {}) => {
    return await api.get('/admin/roles', { params });
  },

  getRoleById: async (id) => {
    return await api.get(`/admin/roles/${id}`);
  },

  createRole: async (data) => {
    return await api.post('/admin/roles', data);
  },

  updateRole: async (id, data) => {
    return await api.put(`/admin/roles/${id}`, data);
  },

  deleteRole: async (id) => {
    return await api.delete(`/admin/roles/${id}`);
  },

  getRolePermissions: async (id) => {
    return await api.get(`/admin/roles/${id}/permissions`);
  },

  updateRolePermissions: async (id, data) => {
    return await api.put(`/admin/roles/${id}/permissions`, data);
  },

  // Settings
  getSystemSettings: async () => {
    return await api.get('/admin/settings');
  },

  updateSystemSettings: async (data) => {
    return await api.put('/admin/settings', data);
  },

  getCompanyProfile: async () => {
    return await api.get('/admin/settings/company');
  },

  updateCompanyProfile: async (data) => {
    return await api.put('/admin/settings/company', data);
  },

  getEmailSettings: async () => {
    return await api.get('/admin/settings/email');
  },

  updateEmailSettings: async (data) => {
    return await api.put('/admin/settings/email', data);
  },

  getNotificationSettings: async () => {
    return await api.get('/admin/settings/notifications');
  },

  updateNotificationSettings: async (data) => {
    return await api.put('/admin/settings/notifications', data);
  },

  getBackupSettings: async () => {
    return await api.get('/admin/settings/backup');
  },

  updateBackupSettings: async (data) => {
    return await api.put('/admin/settings/backup', data);
  },

  getSecuritySettings: async () => {
    return await api.get('/admin/settings/security');
  },

  updateSecuritySettings: async (data) => {
    return await api.put('/admin/settings/security', data);
  },

  // Approvals
  getPendingApprovals: async () => {
    return await api.get('/admin/approvals/pending');
  },

  approveRequest: async (id, data) => {
    return await api.post(`/admin/approvals/${id}/approve`, data);
  },

  rejectRequest: async (id, data) => {
    return await api.post(`/admin/approvals/${id}/reject`, data);
  },

  getApprovalWorkflow: async () => {
    return await api.get('/admin/approvals/workflow');
  },

  updateApprovalWorkflow: async (data) => {
    return await api.put('/admin/approvals/workflow', data);
  },

  getApprovalHistory: async (params = {}) => {
    return await api.get('/admin/approvals/history', { params });
  },

  getApprovalSettings: async () => {
    return await api.get('/admin/approvals/settings');
  },

  updateApprovalSettings: async (data) => {
    return await api.put('/admin/approvals/settings', data);
  },

  // Data Management
  importData: async (file, type) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('type', type);
    return await api.post('/admin/data/import', formData, {
      headers: { 'Content-Type': 'multipart/form-data' }
    });
  },

  exportData: async (params = {}) => {
    return await api.get('/admin/data/export', { params, responseType: 'blob' });
  },

  createBackup: async () => {
    return await api.post('/admin/data/backup');
  },

  getBackups: async () => {
    return await api.get('/admin/data/backups');
  },

  restoreBackup: async (backupId) => {
    return await api.post(`/admin/data/restore/${backupId}`);
  }
};

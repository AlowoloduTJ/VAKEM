import api from './api';

export const hrService = {
  // Employees
  getEmployees: async (params = {}) => {
    return await api.get('/hr/employees', { params });
  },

  getEmployeeById: async (id) => {
    return await api.get(`/hr/employees/${id}`);
  },

  createEmployee: async (data) => {
    return await api.post('/hr/employees', data);
  },

  updateEmployee: async (id, data) => {
    return await api.put(`/hr/employees/${id}`, data);
  },

  getEmployeeDocuments: async (id) => {
    return await api.get(`/hr/employees/${id}/documents`);
  },

  // Attendance
  getAttendances: async (params = {}) => {
    return await api.get('/hr/attendances', { params });
  },

  checkIn: async (data) => {
    return await api.post('/hr/attendances/check-in', data);
  },

  checkOut: async (data) => {
    return await api.post('/hr/attendances/check-out', data);
  },

  getEmployeeAttendance: async (employeeId, params = {}) => {
    return await api.get(`/hr/employees/${employeeId}/attendance`, { params });
  },

  // Leave
  getLeaves: async (params = {}) => {
    return await api.get('/hr/leaves', { params });
  },

  createLeave: async (data) => {
    return await api.post('/hr/leaves', data);
  },

  approveLeave: async (id, data) => {
    return await api.post(`/hr/leaves/${id}/approve`, data);
  },

  getLeaveBalance: async (employeeId, params = {}) => {
    return await api.get(`/hr/employees/${employeeId}/leave-balance`, { params });
  },

  // Payroll
  getPayrolls: async (params = {}) => {
    return await api.get('/hr/payrolls', { params });
  },

  processPayroll: async (data) => {
    return await api.post('/hr/payrolls/process', data);
  },

  getEmployeePayrolls: async (employeeId, params = {}) => {
    return await api.get(`/hr/employees/${employeeId}/payrolls`, { params });
  },

  // Departments
  getDepartments: async (params = {}) => {
    return await api.get('/hr/departments', { params });
  },

  getDepartmentStructure: async () => {
    return await api.get('/hr/departments/structure');
  },

  // Reports
  getHeadcountReport: async (params = {}) => {
    return await api.get('/hr/reports/headcount', { params });
  },

  getAttendanceReport: async (params = {}) => {
    return await api.get('/hr/reports/attendance', { params });
  },

  getLeaveReport: async (params = {}) => {
    return await api.get('/hr/reports/leave', { params });
  },

  getPayrollReport: async (params = {}) => {
    return await api.get('/hr/reports/payroll', { params });
  },

  getTurnoverReport: async (params = {}) => {
    return await api.get('/hr/reports/turnover', { params });
  }
};

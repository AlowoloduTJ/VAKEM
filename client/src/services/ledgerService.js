import api from './api';

export const ledgerService = {
  // Clients
  getClients: async (params = {}) => {
    return await api.get('/ledger/clients', { params });
  },

  getClientById: async (id) => {
    return await api.get(`/ledger/clients/${id}`);
  },

  createClient: async (data) => {
    return await api.post('/ledger/clients', data);
  },

  updateClient: async (id, data) => {
    return await api.put(`/ledger/clients/${id}`, data);
  },

  deleteClient: async (id) => {
    return await api.delete(`/ledger/clients/${id}`);
  },

  getClientTransactions: async (id, params = {}) => {
    return await api.get(`/ledger/clients/${id}/transactions`, { params });
  },

  getClientInvoices: async (id, params = {}) => {
    return await api.get(`/ledger/clients/${id}/invoices`, { params });
  },

  getClientPayments: async (id, params = {}) => {
    return await api.get(`/ledger/clients/${id}/payments`, { params });
  },

  getClientStatement: async (id, params = {}) => {
    return await api.get(`/ledger/clients/${id}/statement`, { params });
  },

  getClientAgingReport: async (id) => {
    return await api.get(`/ledger/clients/${id}/aging`);
  },

  // Customers
  getCustomers: async (params = {}) => {
    return await api.get('/ledger/customers', { params });
  },

  getCustomerById: async (id) => {
    return await api.get(`/ledger/customers/${id}`);
  },

  createCustomer: async (data) => {
    return await api.post('/ledger/customers', data);
  },

  updateCustomer: async (id, data) => {
    return await api.put(`/ledger/customers/${id}`, data);
  },

  deleteCustomer: async (id) => {
    return await api.delete(`/ledger/customers/${id}`);
  },

  getCustomerTransactions: async (id, params = {}) => {
    return await api.get(`/ledger/customers/${id}/transactions`, { params });
  },

  getCustomerOrders: async (id, params = {}) => {
    return await api.get(`/ledger/customers/${id}/orders`, { params });
  },

  getCustomerPayments: async (id, params = {}) => {
    return await api.get(`/ledger/customers/${id}/payments`, { params });
  },

  getCustomerStatement: async (id, params = {}) => {
    return await api.get(`/ledger/customers/${id}/statement`, { params });
  },

  getCustomerAgingReport: async (id) => {
    return await api.get(`/ledger/customers/${id}/aging`);
  },

  // Office Divisions
  getDivisions: async (params = {}) => {
    return await api.get('/ledger/divisions', { params });
  },

  getDivisionById: async (id) => {
    return await api.get(`/ledger/divisions/${id}`);
  },

  createDivision: async (data) => {
    return await api.post('/ledger/divisions', data);
  },

  updateDivision: async (id, data) => {
    return await api.put(`/ledger/divisions/${id}`, data);
  },

  getDivisionBudget: async (id, params = {}) => {
    return await api.get(`/ledger/divisions/${id}/budget`, { params });
  },

  getDivisionExpenses: async (id, params = {}) => {
    return await api.get(`/ledger/divisions/${id}/expenses`, { params });
  },

  getDivisionTransactions: async (id, params = {}) => {
    return await api.get(`/ledger/divisions/${id}/transactions`, { params });
  },

  // Expenses
  getExpenses: async (params = {}) => {
    return await api.get('/ledger/expenses', { params });
  },

  getExpenseById: async (id) => {
    return await api.get(`/ledger/expenses/${id}`);
  },

  createExpense: async (data) => {
    return await api.post('/ledger/expenses', data);
  },

  updateExpense: async (id, data) => {
    return await api.put(`/ledger/expenses/${id}`, data);
  },

  approveExpense: async (id, data) => {
    return await api.post(`/ledger/expenses/${id}/approve`, data);
  },

  getExpenseCategories: async () => {
    return await api.get('/ledger/expenses/categories');
  },

  getRecurringExpenses: async () => {
    return await api.get('/ledger/expenses/recurring');
  },

  // Reimbursements
  getReimbursements: async (params = {}) => {
    return await api.get('/ledger/reimbursements', { params });
  },

  getReimbursementById: async (id) => {
    return await api.get(`/ledger/reimbursements/${id}`);
  },

  createReimbursement: async (data) => {
    return await api.post('/ledger/reimbursements', data);
  },

  approveReimbursement: async (id, data) => {
    return await api.post(`/ledger/reimbursements/${id}/approve`, data);
  },

  createRetirement: async (id, data) => {
    return await api.post(`/ledger/reimbursements/${id}/retirement`, data);
  },

  getPendingRetirements: async () => {
    return await api.get('/ledger/reimbursements/retirements/pending');
  },

  getRetirementHistory: async (params = {}) => {
    return await api.get('/ledger/reimbursements/retirements', { params });
  },

  // General Ledger
  getGeneralLedger: async (params = {}) => {
    return await api.get('/ledger/general', { params });
  },

  getChartOfAccounts: async () => {
    return await api.get('/ledger/accounts');
  },

  createJournalEntry: async (data) => {
    return await api.post('/ledger/journal-entries', data);
  },

  getTrialBalance: async (params = {}) => {
    return await api.get('/ledger/trial-balance', { params });
  },

  getIncomeStatement: async (params = {}) => {
    return await api.get('/ledger/income-statement', { params });
  },

  getBalanceSheet: async (params = {}) => {
    return await api.get('/ledger/balance-sheet', { params });
  },

  getCashFlowStatement: async (params = {}) => {
    return await api.get('/ledger/cash-flow', { params });
  }
};

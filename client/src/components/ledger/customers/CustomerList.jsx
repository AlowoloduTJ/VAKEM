import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ledgerService } from '../../../services/ledgerService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import Table from '../../common/Table';
import SearchBar from '../../common/SearchBar';
import FilterDropdown from '../../common/FilterDropdown';
import ConfirmDialog from '../../common/ConfirmDialog';
import './CustomerList.css';

const CustomerList = () => {
  const navigate = useNavigate();
  const { showError, showSuccess } = useNotification();
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [deleteId, setDeleteId] = useState(null);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });

  useEffect(() => {
    loadCustomers();
  }, [pagination.page, search, statusFilter]);

  const loadCustomers = async () => {
    try {
      setLoading(true);
      const response = await ledgerService.getCustomers({
        page: pagination.page,
        limit: pagination.limit,
        search,
        status: statusFilter || undefined
      });
      
      setCustomers(response.data.items || []);
      setPagination(prev => ({
        ...prev,
        total: response.data.pagination?.total || 0,
        pages: response.data.pagination?.pages || 1
      }));
    } catch (error) {
      showError('Failed to load customers');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      await ledgerService.deleteCustomer(deleteId);
      showSuccess('Customer deleted successfully');
      setDeleteId(null);
      loadCustomers();
    } catch (error) {
      showError(error.response?.data?.message || 'Failed to delete customer');
    }
  };

  const columns = [
    { key: 'code', label: 'Code' },
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    { 
      key: 'balance', 
      label: 'Balance',
      render: (row) => `₦${parseFloat(row.balance || 0).toLocaleString()}`
    },
    { key: 'status', label: 'Status' },
    { 
      key: 'actions', 
      label: 'Actions',
      render: (row) => (
        <div className="action-buttons">
          <button className="btn-small btn-primary" onClick={() => navigate(`/ledger/customers/${row.id}`)}>
            View
          </button>
          <button className="btn-small btn-secondary" onClick={() => navigate(`/ledger/customers/${row.id}/edit`)}>
            Edit
          </button>
          <button className="btn-small btn-danger" onClick={() => setDeleteId(row.id)}>
            Delete
          </button>
        </div>
      )
    }
  ];

  const statusOptions = [
    { value: '', label: 'All Status' },
    { value: 'active', label: 'Active' },
    { value: 'inactive', label: 'Inactive' }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="customer-list">
      <div className="list-header">
        <h2>Customers</h2>
        <button className="btn btn-primary" onClick={() => navigate('/ledger/customers/add')}>
          + Add Customer
        </button>
      </div>

      <div className="list-filters">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search customers..."
        />
        <FilterDropdown
          value={statusFilter}
          onChange={setStatusFilter}
          options={statusOptions}
          label="Status"
        />
      </div>

      <Table
        data={customers}
        columns={columns}
        pagination={pagination}
        onPageChange={(page) => setPagination(prev => ({ ...prev, page }))}
      />

      <ConfirmDialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        title="Delete Customer"
        message="Are you sure you want to delete this customer?"
        confirmText="Delete"
        cancelText="Cancel"
        type="danger"
      />
    </div>
  );
};

export default CustomerList;

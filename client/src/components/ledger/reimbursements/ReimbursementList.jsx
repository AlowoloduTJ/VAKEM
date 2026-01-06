import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ledgerService } from '../../../services/ledgerService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import Table from '../../common/Table';
import SearchBar from '../../common/SearchBar';
import FilterDropdown from '../../common/FilterDropdown';
import './ReimbursementList.css';

const ReimbursementList = () => {
  const navigate = useNavigate();
  const { showError } = useNotification();
  const [reimbursements, setReimbursements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });

  useEffect(() => {
    loadReimbursements();
  }, [pagination.page, search, statusFilter]);

  const loadReimbursements = async () => {
    try {
      setLoading(true);
      const response = await ledgerService.getReimbursements({
        page: pagination.page,
        limit: pagination.limit,
        search,
        status: statusFilter || undefined
      });
      
      setReimbursements(response.data.items || []);
      setPagination(prev => ({
        ...prev,
        total: response.data.pagination?.total || 0,
        pages: response.data.pagination?.pages || 1
      }));
    } catch (error) {
      showError('Failed to load reimbursements');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: 'requestNumber', label: 'Request #' },
    { key: 'requestDate', label: 'Date', render: (row) => new Date(row.requestDate).toLocaleDateString() },
    { key: 'category', label: 'Category' },
    { key: 'description', label: 'Description' },
    { 
      key: 'amount', 
      label: 'Amount',
      render: (row) => `₦${parseFloat(row.amount || 0).toLocaleString()}`
    },
    { key: 'status', label: 'Status' },
    { 
      key: 'actions', 
      label: 'Actions',
      render: (row) => (
        <div className="action-buttons">
          <button className="btn-small btn-primary" onClick={() => navigate(`/ledger/reimbursements/${row.id}`)}>
            View
          </button>
        </div>
      )
    }
  ];

  const statusOptions = [
    { value: '', label: 'All Status' },
    { value: 'pending', label: 'Pending' },
    { value: 'approved', label: 'Approved' },
    { value: 'rejected', label: 'Rejected' },
    { value: 'retired', label: 'Retired' }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="reimbursement-list">
      <div className="list-header">
        <h2>Reimbursements</h2>
        <button className="btn btn-primary" onClick={() => navigate('/ledger/reimbursements/new')}>
          + New Request
        </button>
      </div>

      <div className="list-filters">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search reimbursements..."
        />
        <FilterDropdown
          value={statusFilter}
          onChange={setStatusFilter}
          options={statusOptions}
          label="Status"
        />
      </div>

      <Table
        data={reimbursements}
        columns={columns}
        pagination={pagination}
        onPageChange={(page) => setPagination(prev => ({ ...prev, page }))}
      />
    </div>
  );
};

export default ReimbursementList;

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ledgerService } from '../../../services/ledgerService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import Table from '../../common/Table';
import './PendingRetirements.css';

const PendingRetirements = () => {
  const navigate = useNavigate();
  const { showError } = useNotification();
  const [retirements, setRetirements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });

  useEffect(() => {
    loadPendingRetirements();
  }, [pagination.page]);

  const loadPendingRetirements = async () => {
    try {
      setLoading(true);
      const response = await ledgerService.getPendingRetirements();
      setRetirements(response.data || []);
      setPagination(prev => ({
        ...prev,
        total: response.data?.length || 0
      }));
    } catch (error) {
      showError('Failed to load pending retirements');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: 'reimbursementNumber', label: 'Reimbursement #' },
    { key: 'retirementDate', label: 'Retirement Date', render: (row) => new Date(row.retirementDate).toLocaleDateString() },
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
        <button 
          className="btn-small btn-primary" 
          onClick={() => navigate(`/ledger/reimbursements/${row.reimbursementId}`)}
        >
          View
        </button>
      )
    }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="pending-retirements">
      <h2>Pending Retirements</h2>
      <Table
        data={retirements}
        columns={columns}
        pagination={pagination}
        onPageChange={(page) => setPagination(prev => ({ ...prev, page }))}
      />
    </div>
  );
};

export default PendingRetirements;

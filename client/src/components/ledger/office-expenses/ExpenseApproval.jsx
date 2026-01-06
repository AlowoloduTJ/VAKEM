import React, { useState, useEffect } from 'react';
import { ledgerService } from '../../../services/ledgerService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import Table from '../../common/Table';
import ConfirmDialog from '../../common/ConfirmDialog';
import './ExpenseApproval.css';

const ExpenseApproval = () => {
  const { showSuccess, showError } = useNotification();
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [approvalId, setApprovalId] = useState(null);
  const [action, setAction] = useState('');

  useEffect(() => {
    loadPendingExpenses();
  }, []);

  const loadPendingExpenses = async () => {
    try {
      setLoading(true);
      const response = await ledgerService.getExpenses({ status: 'pending' });
      setExpenses(response.data.items || []);
    } catch (error) {
      showError('Failed to load pending expenses');
    } finally {
      setLoading(false);
    }
  };

  const handleApproval = async () => {
    try {
      await ledgerService.approveExpense(approvalId, { action });
      showSuccess(`Expense ${action === 'approve' ? 'approved' : 'rejected'} successfully`);
      setApprovalId(null);
      setAction('');
      loadPendingExpenses();
    } catch (error) {
      showError(error.response?.data?.message || 'Failed to process approval');
    }
  };

  const columns = [
    { key: 'expenseNumber', label: 'Expense #' },
    { key: 'expenseDate', label: 'Date', render: (row) => new Date(row.expenseDate).toLocaleDateString() },
    { key: 'category', label: 'Category' },
    { key: 'description', label: 'Description' },
    { 
      key: 'amount', 
      label: 'Amount',
      render: (row) => `₦${parseFloat(row.amount || 0).toLocaleString()}`
    },
    { 
      key: 'actions', 
      label: 'Actions',
      render: (row) => (
        <div className="action-buttons">
          <button className="btn-small btn-success" onClick={() => { setApprovalId(row.id); setAction('approve'); }}>
            Approve
          </button>
          <button className="btn-small btn-danger" onClick={() => { setApprovalId(row.id); setAction('reject'); }}>
            Reject
          </button>
        </div>
      )
    }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="expense-approval">
      <h2>Expense Approval</h2>
      <Table data={expenses} columns={columns} />

      <ConfirmDialog
        isOpen={!!approvalId}
        onClose={() => { setApprovalId(null); setAction(''); }}
        onConfirm={handleApproval}
        title={action === 'approve' ? 'Approve Expense' : 'Reject Expense'}
        message={`Are you sure you want to ${action} this expense?`}
        confirmText={action === 'approve' ? 'Approve' : 'Reject'}
        cancelText="Cancel"
        type={action === 'approve' ? 'success' : 'danger'}
      />
    </div>
  );
};

export default ExpenseApproval;

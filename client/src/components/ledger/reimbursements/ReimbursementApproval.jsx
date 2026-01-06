import React, { useState, useEffect } from 'react';
import { ledgerService } from '../../../services/ledgerService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import Table from '../../common/Table';
import ConfirmDialog from '../../common/ConfirmDialog';
import './ReimbursementApproval.css';

const ReimbursementApproval = () => {
  const { showSuccess, showError } = useNotification();
  const [reimbursements, setReimbursements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [approvalId, setApprovalId] = useState(null);
  const [action, setAction] = useState('');

  useEffect(() => {
    loadPendingReimbursements();
  }, []);

  const loadPendingReimbursements = async () => {
    try {
      setLoading(true);
      const response = await ledgerService.getReimbursements({ status: 'pending' });
      setReimbursements(response.data.items || []);
    } catch (error) {
      showError('Failed to load pending reimbursements');
    } finally {
      setLoading(false);
    }
  };

  const handleApproval = async () => {
    try {
      await ledgerService.approveReimbursement(approvalId, { action });
      showSuccess(`Reimbursement ${action === 'approve' ? 'approved' : 'rejected'} successfully`);
      setApprovalId(null);
      setAction('');
      loadPendingReimbursements();
    } catch (error) {
      showError(error.response?.data?.message || 'Failed to process approval');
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
    <div className="reimbursement-approval">
      <h2>Reimbursement Approval</h2>
      <Table data={reimbursements} columns={columns} />

      <ConfirmDialog
        isOpen={!!approvalId}
        onClose={() => { setApprovalId(null); setAction(''); }}
        onConfirm={handleApproval}
        title={action === 'approve' ? 'Approve Reimbursement' : 'Reject Reimbursement'}
        message={`Are you sure you want to ${action} this reimbursement?`}
        confirmText={action === 'approve' ? 'Approve' : 'Reject'}
        cancelText="Cancel"
        type={action === 'approve' ? 'success' : 'danger'}
      />
    </div>
  );
};

export default ReimbursementApproval;

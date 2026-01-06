import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminService } from '../../../services/adminService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import Table from '../../common/Table';
import ConfirmDialog from '../../common/ConfirmDialog';
import './PendingApprovals.css';

const PendingApprovals = () => {
  const navigate = useNavigate();
  const { showSuccess, showError } = useNotification();
  const [approvals, setApprovals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [actionId, setActionId] = useState(null);
  const [action, setAction] = useState('');

  useEffect(() => {
    loadPendingApprovals();
  }, []);

  const loadPendingApprovals = async () => {
    try {
      setLoading(true);
      const response = await adminService.getPendingApprovals();
      setApprovals(response.data || []);
    } catch (error) {
      showError('Failed to load pending approvals');
    } finally {
      setLoading(false);
    }
  };

  const handleAction = async () => {
    try {
      if (action === 'approve') {
        await adminService.approveRequest(actionId, {});
      } else {
        await adminService.rejectRequest(actionId, {});
      }
      showSuccess(`Request ${action === 'approve' ? 'approved' : 'rejected'} successfully`);
      setActionId(null);
      setAction('');
      loadPendingApprovals();
    } catch (error) {
      showError(error.response?.data?.message || 'Failed to process approval');
    }
  };

  const columns = [
    { key: 'requestDate', label: 'Date', render: (row) => new Date(row.requestDate).toLocaleDateString() },
    { key: 'requestType', label: 'Type' },
    { key: 'requestedBy', label: 'Requested By' },
    { key: 'description', label: 'Description' },
    { key: 'amount', label: 'Amount', render: (row) => row.amount ? `₦${parseFloat(row.amount).toLocaleString()}` : '-' },
    { 
      key: 'actions', 
      label: 'Actions',
      render: (row) => (
        <div className="action-buttons">
          <button className="btn-small btn-success" onClick={() => { setActionId(row.id); setAction('approve'); }}>
            Approve
          </button>
          <button className="btn-small btn-danger" onClick={() => { setActionId(row.id); setAction('reject'); }}>
            Reject
          </button>
          <button className="btn-small btn-primary" onClick={() => navigate(`/admin/approvals/${row.id}`)}>
            View
          </button>
        </div>
      )
    }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="pending-approvals">
      <h2>Pending Approvals</h2>
      <Table data={approvals} columns={columns} />

      <ConfirmDialog
        isOpen={!!actionId}
        onClose={() => { setActionId(null); setAction(''); }}
        onConfirm={handleAction}
        title={action === 'approve' ? 'Approve Request' : 'Reject Request'}
        message={`Are you sure you want to ${action} this request?`}
        confirmText={action === 'approve' ? 'Approve' : 'Reject'}
        cancelText="Cancel"
        type={action === 'approve' ? 'success' : 'danger'}
      />
    </div>
  );
};

export default PendingApprovals;

import React, { useState, useEffect } from 'react';
import { hrService } from '../../../services/hrService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import Table from '../../common/Table';
import ConfirmDialog from '../../common/ConfirmDialog';
import './LeaveApproval.css';

const LeaveApproval = () => {
  const { showSuccess, showError } = useNotification();
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [approvalId, setApprovalId] = useState(null);
  const [action, setAction] = useState('');

  useEffect(() => {
    loadPendingLeaves();
  }, []);

  const loadPendingLeaves = async () => {
    try {
      setLoading(true);
      const response = await hrService.getLeaves({ status: 'pending' });
      setLeaves(response.data.items || []);
    } catch (error) {
      showError('Failed to load pending leave requests');
    } finally {
      setLoading(false);
    }
  };

  const handleApproval = async () => {
    try {
      await hrService.approveLeave(approvalId, { action });
      showSuccess(`Leave request ${action === 'approve' ? 'approved' : 'rejected'} successfully`);
      setApprovalId(null);
      setAction('');
      loadPendingLeaves();
    } catch (error) {
      showError(error.response?.data?.message || 'Failed to process approval');
    }
  };

  const columns = [
    { key: 'employeeName', label: 'Employee' },
    { key: 'leaveType', label: 'Leave Type' },
    { key: 'startDate', label: 'Start Date', render: (row) => new Date(row.startDate).toLocaleDateString() },
    { key: 'endDate', label: 'End Date', render: (row) => new Date(row.endDate).toLocaleDateString() },
    { key: 'days', label: 'Days' },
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
    <div className="leave-approval">
      <h2>Leave Approval</h2>
      <Table data={leaves} columns={columns} />

      <ConfirmDialog
        isOpen={!!approvalId}
        onClose={() => { setApprovalId(null); setAction(''); }}
        onConfirm={handleApproval}
        title={action === 'approve' ? 'Approve Leave' : 'Reject Leave'}
        message={`Are you sure you want to ${action} this leave request?`}
        confirmText={action === 'approve' ? 'Approve' : 'Reject'}
        cancelText="Cancel"
        type={action === 'approve' ? 'success' : 'danger'}
      />
    </div>
  );
};

export default LeaveApproval;

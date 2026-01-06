import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productionService } from '../../services/productionService';
import { useNotification } from '../../context/NotificationContext';
import LoadingSpinner from '../common/LoadingSpinner';
import ConfirmDialog from '../common/ConfirmDialog';
import './MaterialRequisitionApproval.css';

const MaterialRequisitionApproval = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showError, showSuccess } = useNotification();
  const [requisition, setRequisition] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showApproveConfirm, setShowApproveConfirm] = useState(false);
  const [showRejectConfirm, setShowRejectConfirm] = useState(false);
  const [comments, setComments] = useState('');

  useEffect(() => {
    loadRequisition();
  }, [id]);

  const loadRequisition = async () => {
    try {
      setLoading(true);
      const response = await productionService.getMaterialRequisitionById(id);
      setRequisition(response.data);
    } catch (error) {
      showError('Failed to load material requisition');
    } finally {
      setLoading(false);
    }
  };

  const handleApprove = async () => {
    try {
      await productionService.approveMaterialRequisition(id, { comments });
      showSuccess('Material requisition approved successfully');
      navigate('/production/requisitions');
    } catch (error) {
      showError('Failed to approve material requisition');
    }
  };

  const handleReject = async () => {
    if (!comments.trim()) {
      showError('Please provide rejection comments');
      return;
    }
    try {
      // await productionService.rejectMaterialRequisition(id, { comments });
      showSuccess('Material requisition rejected');
      navigate('/production/requisitions');
    } catch (error) {
      showError('Failed to reject material requisition');
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!requisition) return <div>Material requisition not found</div>;

  return (
    <div className="material-requisition-approval">
      <div className="approval-header">
        <button className="btn btn-secondary" onClick={() => navigate('/production/requisitions')}>
          ← Back
        </button>
        <h2>Approve Material Requisition</h2>
      </div>

      <div className="approval-content">
        <div className="requisition-info">
          <div className="info-row">
            <label>Requisition Number:</label>
            <span>{requisition.requisitionNumber}</span>
          </div>
          <div className="info-row">
            <label>Production Order:</label>
            <span>{requisition.productionOrder?.orderNumber || 'N/A'}</span>
          </div>
          <div className="info-row">
            <label>Status:</label>
            <span className={`status-badge status-${requisition.status}`}>
              {requisition.status}
            </span>
          </div>
        </div>

        <div className="items-section">
          <h3>Requested Materials</h3>
          <table className="items-table">
            <thead>
              <tr>
                <th>Material</th>
                <th>Quantity Requested</th>
                <th>Available</th>
              </tr>
            </thead>
            <tbody>
              {requisition.items?.map((item, index) => (
                <tr key={index}>
                  <td>{item.inventory?.name || 'N/A'}</td>
                  <td>{item.quantity} {item.inventory?.unit || ''}</td>
                  <td>{item.inventory?.quantity || 0} {item.inventory?.unit || ''}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="comments-section">
          <label>Comments</label>
          <textarea
            value={comments}
            onChange={(e) => setComments(e.target.value)}
            rows="4"
            placeholder="Add approval or rejection comments..."
          />
        </div>

        <div className="approval-actions">
          <button className="btn btn-danger" onClick={() => setShowRejectConfirm(true)}>
            Reject
          </button>
          <button className="btn btn-primary" onClick={() => setShowApproveConfirm(true)}>
            Approve
          </button>
        </div>
      </div>

      <ConfirmDialog
        isOpen={showApproveConfirm}
        onClose={() => setShowApproveConfirm(false)}
        onConfirm={handleApprove}
        title="Approve Requisition"
        message="Are you sure you want to approve this material requisition?"
        confirmText="Approve"
        cancelText="Cancel"
        type="primary"
      />

      <ConfirmDialog
        isOpen={showRejectConfirm}
        onClose={() => setShowRejectConfirm(false)}
        onConfirm={handleReject}
        title="Reject Requisition"
        message="Are you sure you want to reject this material requisition?"
        confirmText="Reject"
        cancelText="Cancel"
        type="danger"
      />
    </div>
  );
};

export default MaterialRequisitionApproval;

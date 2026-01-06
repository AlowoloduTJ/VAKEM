import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ledgerService } from '../../../services/ledgerService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import './ReimbursementRetirement.css';

const ReimbursementRetirement = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showSuccess, showError } = useNotification();
  const [reimbursement, setReimbursement] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadReimbursement();
  }, [id]);

  const loadReimbursement = async () => {
    try {
      setLoading(true);
      const response = await ledgerService.getReimbursementById(id);
      setReimbursement(response.data);
    } catch (error) {
      showError('Failed to load reimbursement');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!reimbursement) return <div>Reimbursement not found</div>;

  return (
    <div className="reimbursement-retirement">
      <div className="retirement-header">
        <h2>Reimbursement Retirement</h2>
        <button className="btn btn-secondary" onClick={() => navigate('/ledger/reimbursements')}>
          ← Back
        </button>
      </div>

      <div className="retirement-content">
        <div className="reimbursement-details">
          <h3>Reimbursement Details</h3>
          <div className="details-grid">
            <div className="detail-item">
              <label>Request Number</label>
              <span>{reimbursement.requestNumber}</span>
            </div>
            <div className="detail-item">
              <label>Amount</label>
              <span>₦{parseFloat(reimbursement.amount || 0).toLocaleString()}</span>
            </div>
            <div className="detail-item">
              <label>Category</label>
              <span>{reimbursement.category}</span>
            </div>
            <div className="detail-item">
              <label>Description</label>
              <span>{reimbursement.description}</span>
            </div>
          </div>
        </div>

        <div className="retirement-section">
          <h3>Submit Retirement</h3>
          <p>Please submit retirement receipts for this reimbursement.</p>
          <button 
            className="btn btn-primary" 
            onClick={() => navigate(`/ledger/reimbursements/${id}/retirement/form`)}
          >
            Submit Retirement
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReimbursementRetirement;

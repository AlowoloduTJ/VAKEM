import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ledgerService } from '../../../services/ledgerService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import './CustomerDetails.css';

const CustomerDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showError } = useNotification();
  const [customer, setCustomer] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCustomer();
  }, [id]);

  const loadCustomer = async () => {
    try {
      setLoading(true);
      const response = await ledgerService.getCustomerById(id);
      setCustomer(response.data);
    } catch (error) {
      showError('Failed to load customer details');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!customer) return <div>Customer not found</div>;

  return (
    <div className="customer-details">
      <div className="details-header">
        <button className="btn btn-secondary" onClick={() => navigate('/ledger/customers')}>
          ← Back
        </button>
        <div className="header-actions">
          <button className="btn btn-primary" onClick={() => navigate(`/ledger/customers/${id}/edit`)}>
            Edit
          </button>
        </div>
      </div>

      <div className="details-content">
        <div className="details-section">
          <h2>{customer.name}</h2>
          <div className="details-grid">
            <div className="detail-item">
              <label>Code</label>
              <span>{customer.code || 'N/A'}</span>
            </div>
            <div className="detail-item">
              <label>Email</label>
              <span>{customer.email || 'N/A'}</span>
            </div>
            <div className="detail-item">
              <label>Phone</label>
              <span>{customer.phone || 'N/A'}</span>
            </div>
            <div className="detail-item">
              <label>Credit Limit</label>
              <span>₦{parseFloat(customer.creditLimit || 0).toLocaleString()}</span>
            </div>
            <div className="detail-item">
              <label>Current Balance</label>
              <span className={parseFloat(customer.balance || 0) >= 0 ? 'positive' : 'negative'}>
                ₦{Math.abs(parseFloat(customer.balance || 0)).toLocaleString()}
              </span>
            </div>
            <div className="detail-item">
              <label>Status</label>
              <span className={`status-badge status-${customer.status}`}>
                {customer.status}
              </span>
            </div>
            {customer.address && (
              <div className="detail-item full-width">
                <label>Address</label>
                <p>{customer.address}</p>
              </div>
            )}
          </div>
        </div>

        <div className="details-tabs">
          <button className="tab-btn active" onClick={() => navigate(`/ledger/customers/${id}/transactions`)}>
            Transactions
          </button>
          <button className="tab-btn" onClick={() => navigate(`/ledger/customers/${id}/orders`)}>
            Orders
          </button>
          <button className="tab-btn" onClick={() => navigate(`/ledger/customers/${id}/payments`)}>
            Payments
          </button>
          <button className="tab-btn" onClick={() => navigate(`/ledger/customers/${id}/statement`)}>
            Statement
          </button>
        </div>
      </div>
    </div>
  );
};

export default CustomerDetails;

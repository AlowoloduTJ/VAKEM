import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ledgerService } from '../../../services/ledgerService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import './ClientDetails.css';

const ClientDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showError } = useNotification();
  const [client, setClient] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadClient();
  }, [id]);

  const loadClient = async () => {
    try {
      setLoading(true);
      const response = await ledgerService.getClientById(id);
      setClient(response.data);
    } catch (error) {
      showError('Failed to load client details');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!client) return <div>Client not found</div>;

  return (
    <div className="client-details">
      <div className="details-header">
        <button className="btn btn-secondary" onClick={() => navigate('/ledger/clients')}>
          ← Back
        </button>
        <div className="header-actions">
          <button className="btn btn-primary" onClick={() => navigate(`/ledger/clients/${id}/edit`)}>
            Edit
          </button>
        </div>
      </div>

      <div className="details-content">
        <div className="details-section">
          <h2>{client.name}</h2>
          <div className="details-grid">
            <div className="detail-item">
              <label>Code</label>
              <span>{client.code || 'N/A'}</span>
            </div>
            <div className="detail-item">
              <label>Email</label>
              <span>{client.email || 'N/A'}</span>
            </div>
            <div className="detail-item">
              <label>Phone</label>
              <span>{client.phone || 'N/A'}</span>
            </div>
            <div className="detail-item">
              <label>Contact Person</label>
              <span>{client.contactPerson || 'N/A'}</span>
            </div>
            <div className="detail-item">
              <label>Credit Limit</label>
              <span>₦{parseFloat(client.creditLimit || 0).toLocaleString()}</span>
            </div>
            <div className="detail-item">
              <label>Current Balance</label>
              <span className={parseFloat(client.balance || 0) >= 0 ? 'positive' : 'negative'}>
                ₦{Math.abs(parseFloat(client.balance || 0)).toLocaleString()}
              </span>
            </div>
            <div className="detail-item">
              <label>Status</label>
              <span className={`status-badge status-${client.status}`}>
                {client.status}
              </span>
            </div>
            {client.address && (
              <div className="detail-item full-width">
                <label>Address</label>
                <p>{client.address}</p>
              </div>
            )}
          </div>
        </div>

        <div className="details-tabs">
          <button className="tab-btn active" onClick={() => navigate(`/ledger/clients/${id}/transactions`)}>
            Transactions
          </button>
          <button className="tab-btn" onClick={() => navigate(`/ledger/clients/${id}/invoices`)}>
            Invoices
          </button>
          <button className="tab-btn" onClick={() => navigate(`/ledger/clients/${id}/payments`)}>
            Payments
          </button>
          <button className="tab-btn" onClick={() => navigate(`/ledger/clients/${id}/statement`)}>
            Statement
          </button>
        </div>
      </div>
    </div>
  );
};

export default ClientDetails;

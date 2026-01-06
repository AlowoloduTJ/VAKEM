import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { warehouseService } from '../../services/warehouseService';
import { useNotification } from '../../context/NotificationContext';
import LoadingSpinner from '../common/LoadingSpinner';
import './BulkPurchaseDetails.css';

const BulkPurchaseDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showError } = useNotification();
  const [purchase, setPurchase] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPurchase();
  }, [id]);

  const loadPurchase = async () => {
    try {
      setLoading(true);
      const response = await warehouseService.getBulkPurchaseById(id);
      setPurchase(response.data);
    } catch (error) {
      showError('Failed to load purchase details');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!purchase) return <div>Purchase not found</div>;

  return (
    <div className="bulk-purchase-details">
      <div className="details-header">
        <button className="btn btn-secondary" onClick={() => navigate('/warehouse/purchases')}>
          ← Back
        </button>
        <h2>Purchase #{purchase.purchaseNumber}</h2>
      </div>

      <div className="details-content">
        <div className="details-section">
          <div className="detail-row">
            <label>Supplier:</label>
            <span>{purchase.supplier?.name || 'N/A'}</span>
          </div>
          <div className="detail-row">
            <label>Date:</label>
            <span>{new Date(purchase.purchaseDate).toLocaleDateString()}</span>
          </div>
          <div className="detail-row">
            <label>Status:</label>
            <span className={`status-badge status-${purchase.status}`}>
              {purchase.status}
            </span>
          </div>
          <div className="detail-row">
            <label>Total Amount:</label>
            <span className="amount">₦{parseFloat(purchase.totalAmount).toLocaleString()}</span>
          </div>
        </div>

        <div className="items-section">
          <h3>Items</h3>
          <table className="items-table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Quantity</th>
                <th>Unit Price</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {purchase.items?.map((item, index) => (
                <tr key={index}>
                  <td>{item.inventory?.name || 'N/A'}</td>
                  <td>{item.quantity} {item.inventory?.unit || ''}</td>
                  <td>₦{parseFloat(item.unitPrice).toLocaleString()}</td>
                  <td>₦{parseFloat(item.totalAmount).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {purchase.notes && (
          <div className="notes-section">
            <h3>Notes</h3>
            <p>{purchase.notes}</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default BulkPurchaseDetails;

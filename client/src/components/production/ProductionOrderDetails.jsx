import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { productionService } from '../../services/productionService';
import { useNotification } from '../../context/NotificationContext';
import LoadingSpinner from '../common/LoadingSpinner';
import ConfirmDialog from '../common/ConfirmDialog';
import './ProductionOrderDetails.css';

const ProductionOrderDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showError, showSuccess } = useNotification();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  useEffect(() => {
    loadOrder();
  }, [id]);

  const loadOrder = async () => {
    try {
      setLoading(true);
      const response = await productionService.getProductionOrderById(id);
      setOrder(response.data);
    } catch (error) {
      showError('Failed to load production order');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      await productionService.deleteProductionOrder(id);
      showSuccess('Production order deleted successfully');
      navigate('/production/orders');
    } catch (error) {
      showError('Failed to delete production order');
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!order) return <div>Production order not found</div>;

  return (
    <div className="production-order-details">
      <div className="details-header">
        <button className="btn btn-secondary" onClick={() => navigate('/production/orders')}>
          ← Back
        </button>
        <div className="header-actions">
          <button className="btn btn-primary" onClick={() => navigate(`/production/orders/${id}/edit`)}>
            Edit
          </button>
          <button className="btn btn-danger" onClick={() => setShowDeleteConfirm(true)}>
            Delete
          </button>
        </div>
      </div>

      <div className="details-content">
        <div className="details-section">
          <h2>Order #{order.orderNumber}</h2>
          <div className="details-grid">
            <div className="detail-item">
              <label>Product Name</label>
              <span>{order.productName}</span>
            </div>
            <div className="detail-item">
              <label>Quantity</label>
              <span>{order.quantity} {order.unit}</span>
            </div>
            <div className="detail-item">
              <label>Status</label>
              <span className={`status-badge status-${order.status}`}>
                {order.status.replace('_', ' ')}
              </span>
            </div>
            <div className="detail-item">
              <label>Planned Start Date</label>
              <span>{new Date(order.plannedStartDate).toLocaleDateString()}</span>
            </div>
            <div className="detail-item">
              <label>Planned End Date</label>
              <span>{new Date(order.plannedEndDate).toLocaleDateString()}</span>
            </div>
            {order.actualStartDate && (
              <div className="detail-item">
                <label>Actual Start Date</label>
                <span>{new Date(order.actualStartDate).toLocaleDateString()}</span>
              </div>
            )}
            {order.actualEndDate && (
              <div className="detail-item">
                <label>Actual End Date</label>
                <span>{new Date(order.actualEndDate).toLocaleDateString()}</span>
              </div>
            )}
            {order.notes && (
              <div className="detail-item full-width">
                <label>Notes</label>
                <p>{order.notes}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <ConfirmDialog
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={handleDelete}
        title="Delete Production Order"
        message="Are you sure you want to delete this production order?"
        confirmText="Delete"
        cancelText="Cancel"
        type="danger"
      />
    </div>
  );
};

export default ProductionOrderDetails;

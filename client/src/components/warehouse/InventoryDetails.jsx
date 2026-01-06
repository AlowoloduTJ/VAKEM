import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { warehouseService } from '../../services/warehouseService';
import { useNotification } from '../../context/NotificationContext';
import LoadingSpinner from '../common/LoadingSpinner';
import Modal from '../common/Modal';
import ConfirmDialog from '../common/ConfirmDialog';
import './InventoryDetails.css';

const InventoryDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showError, showSuccess } = useNotification();
  const [inventory, setInventory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);

  useEffect(() => {
    loadInventory();
  }, [id]);

  const loadInventory = async () => {
    try {
      setLoading(true);
      const response = await warehouseService.getInventoryById(id);
      setInventory(response.data);
    } catch (error) {
      showError('Failed to load inventory details');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      await warehouseService.deleteInventory(id);
      showSuccess('Inventory item deleted successfully');
      navigate('/warehouse/inventory');
    } catch (error) {
      showError('Failed to delete inventory item');
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!inventory) return <div>Inventory item not found</div>;

  return (
    <div className="inventory-details">
      <div className="details-header">
        <button className="btn btn-secondary" onClick={() => navigate('/warehouse/inventory')}>
          ← Back
        </button>
        <div className="header-actions">
          <button className="btn btn-primary" onClick={() => setShowEditModal(true)}>
            Edit
          </button>
          <button className="btn btn-danger" onClick={() => setShowDeleteConfirm(true)}>
            Delete
          </button>
        </div>
      </div>

      <div className="details-content">
        <div className="details-section">
          <h2>{inventory.name}</h2>
          <div className="details-grid">
            <div className="detail-item">
              <label>Code</label>
              <span>{inventory.code}</span>
            </div>
            <div className="detail-item">
              <label>Quantity</label>
              <span>{inventory.quantity} {inventory.unit}</span>
            </div>
            <div className="detail-item">
              <label>Unit Price</label>
              <span>₦{parseFloat(inventory.unitPrice).toLocaleString()}</span>
            </div>
            <div className="detail-item">
              <label>Status</label>
              <span className={`status-badge status-${inventory.status}`}>
                {inventory.status.replace('_', ' ')}
              </span>
            </div>
            <div className="detail-item">
              <label>Reorder Level</label>
              <span>{inventory.reorderLevel} {inventory.unit}</span>
            </div>
            <div className="detail-item">
              <label>Location</label>
              <span>{inventory.location || 'N/A'}</span>
            </div>
            {inventory.description && (
              <div className="detail-item full-width">
                <label>Description</label>
                <p>{inventory.description}</p>
              </div>
            )}
          </div>
        </div>
      </div>

      <ConfirmDialog
        isOpen={showDeleteConfirm}
        onClose={() => setShowDeleteConfirm(false)}
        onConfirm={handleDelete}
        title="Delete Inventory Item"
        message="Are you sure you want to delete this inventory item? This action cannot be undone."
        confirmText="Delete"
        cancelText="Cancel"
        type="danger"
      />
    </div>
  );
};

export default InventoryDetails;

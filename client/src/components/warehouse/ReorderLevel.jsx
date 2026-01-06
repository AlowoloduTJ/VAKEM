import React, { useState, useEffect } from 'react';
import { warehouseService } from '../../services/warehouseService';
import { useNotification } from '../../context/NotificationContext';
import LoadingSpinner from '../common/LoadingSpinner';
import Modal from '../common/Modal';
import './ReorderLevel.css';

const ReorderLevel = () => {
  const { showError, showSuccess } = useNotification();
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedItem, setSelectedItem] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({
    minimumLevel: '',
    maximumLevel: '',
    reorderQuantity: ''
  });

  useEffect(() => {
    loadInventory();
  }, []);

  const loadInventory = async () => {
    try {
      setLoading(true);
      const response = await warehouseService.getInventory();
      setInventory(response.data.items || []);
    } catch (error) {
      showError('Failed to load inventory');
    } finally {
      setLoading(false);
    }
  };

  const openModal = (item) => {
    setSelectedItem(item);
    setFormData({
      minimumLevel: item.reorderLevel || '',
      maximumLevel: '',
      reorderQuantity: item.reorderLevel || ''
    });
    setShowModal(true);
  };

  const handleSave = async () => {
    try {
      await warehouseService.updateInventory(selectedItem.id, {
        reorderLevel: formData.minimumLevel
      });
      showSuccess('Reorder level updated successfully');
      setShowModal(false);
      loadInventory();
    } catch (error) {
      showError('Failed to update reorder level');
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="reorder-level">
      <h2>Reorder Levels</h2>
      <div className="reorder-table-container">
        <table className="reorder-table">
          <thead>
            <tr>
              <th>Item Code</th>
              <th>Item Name</th>
              <th>Current Quantity</th>
              <th>Reorder Level</th>
              <th>Status</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {inventory.map(item => (
              <tr key={item.id}>
                <td>{item.code}</td>
                <td>{item.name}</td>
                <td>{item.quantity} {item.unit}</td>
                <td>{item.reorderLevel} {item.unit}</td>
                <td>
                  <span className={`status-badge status-${item.status}`}>
                    {item.status.replace('_', ' ')}
                  </span>
                </td>
                <td>
                  <button className="btn btn-primary" onClick={() => openModal(item)}>
                    Set Reorder Level
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal
        isOpen={showModal}
        onClose={() => setShowModal(false)}
        title={`Set Reorder Level - ${selectedItem?.name}`}
      >
        <div className="reorder-form">
          <div className="form-group">
            <label>Minimum Level (Reorder Point) *</label>
            <input
              type="number"
              step="0.01"
              value={formData.minimumLevel}
              onChange={(e) => setFormData({ ...formData, minimumLevel: e.target.value })}
            />
            <small>Alert when stock falls below this level</small>
          </div>

          <div className="form-group">
            <label>Maximum Level</label>
            <input
              type="number"
              step="0.01"
              value={formData.maximumLevel}
              onChange={(e) => setFormData({ ...formData, maximumLevel: e.target.value })}
            />
            <small>Optional: Maximum stock level</small>
          </div>

          <div className="form-group">
            <label>Reorder Quantity</label>
            <input
              type="number"
              step="0.01"
              value={formData.reorderQuantity}
              onChange={(e) => setFormData({ ...formData, reorderQuantity: e.target.value })}
            />
            <small>Suggested quantity to order</small>
          </div>

          <div className="form-actions">
            <button className="btn btn-secondary" onClick={() => setShowModal(false)}>
              Cancel
            </button>
            <button className="btn btn-primary" onClick={handleSave}>
              Save
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default ReorderLevel;

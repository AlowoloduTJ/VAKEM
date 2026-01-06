import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { warehouseService } from '../../services/warehouseService';
import { useNotification } from '../../context/NotificationContext';
import DatePicker from '../common/DatePicker';
import './StockTransferForm.css';

const StockTransferForm = () => {
  const navigate = useNavigate();
  const { showSuccess, showError } = useNotification();
  const [loading, setLoading] = useState(false);
  const [inventory, setInventory] = useState([]);
  const [formData, setFormData] = useState({
    fromLocation: '',
    toLocation: '',
    transferDate: new Date().toISOString().split('T')[0],
    items: [{ inventoryId: '', quantity: '' }],
    notes: ''
  });

  useEffect(() => {
    loadInventory();
  }, []);

  const loadInventory = async () => {
    try {
      const response = await warehouseService.getInventory();
      setInventory(response.data.items || []);
    } catch (error) {
      showError('Failed to load inventory');
    }
  };

  const addItem = () => {
    setFormData({
      ...formData,
      items: [...formData.items, { inventoryId: '', quantity: '' }]
    });
  };

  const removeItem = (index) => {
    setFormData({
      ...formData,
      items: formData.items.filter((_, i) => i !== index)
    });
  };

  const updateItem = (index, field, value) => {
    const newItems = [...formData.items];
    newItems[index][field] = value;
    setFormData({ ...formData, items: newItems });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.fromLocation || !formData.toLocation) {
      showError('Please specify both from and to locations');
      return;
    }

    if (formData.items.some(item => !item.inventoryId || !item.quantity)) {
      showError('Please fill all item fields');
      return;
    }

    setLoading(true);
    try {
      await warehouseService.createStockTransfer({
        ...formData,
        items: formData.items.map(item => ({
          inventoryId: item.inventoryId,
          quantity: parseFloat(item.quantity)
        }))
      });
      showSuccess('Stock transfer created successfully');
      navigate('/warehouse/transfers');
    } catch (error) {
      showError(error.response?.data?.message || 'Failed to create stock transfer');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="stock-transfer-form-container">
      <h2>Create Stock Transfer</h2>
      <form onSubmit={handleSubmit} className="stock-transfer-form">
        <div className="form-row">
          <div className="form-group">
            <label>From Location *</label>
            <input
              type="text"
              value={formData.fromLocation}
              onChange={(e) => setFormData({ ...formData, fromLocation: e.target.value })}
              required
            />
          </div>

          <div className="form-group">
            <label>To Location *</label>
            <input
              type="text"
              value={formData.toLocation}
              onChange={(e) => setFormData({ ...formData, toLocation: e.target.value })}
              required
            />
          </div>
        </div>

        <DatePicker
          label="Transfer Date *"
          value={formData.transferDate}
          onChange={(value) => setFormData({ ...formData, transferDate: value })}
          required
        />

        <div className="items-section">
          <div className="section-header">
            <h3>Items</h3>
            <button type="button" className="btn btn-secondary" onClick={addItem}>
              + Add Item
            </button>
          </div>

          {formData.items.map((item, index) => (
            <div key={index} className="item-row">
              <select
                value={item.inventoryId}
                onChange={(e) => updateItem(index, 'inventoryId', e.target.value)}
                required
              >
                <option value="">Select Item</option>
                {inventory.map(inv => (
                  <option key={inv.id} value={inv.id}>
                    {inv.name} ({inv.code}) - Qty: {inv.quantity}
                  </option>
                ))}
              </select>

              <input
                type="number"
                step="0.01"
                placeholder="Quantity"
                value={item.quantity}
                onChange={(e) => updateItem(index, 'quantity', e.target.value)}
                required
              />

              {formData.items.length > 1 && (
                <button
                  type="button"
                  className="btn-remove"
                  onClick={() => removeItem(index)}
                >
                  ×
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="form-group">
          <label>Notes</label>
          <textarea
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            rows="3"
          />
        </div>

        <div className="form-actions">
          <button type="button" className="btn btn-secondary" onClick={() => navigate('/warehouse/transfers')}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Creating...' : 'Create Transfer'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default StockTransferForm;

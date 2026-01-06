import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { productionService } from '../../services/productionService';
import { warehouseService } from '../../services/warehouseService';
import { useNotification } from '../../context/NotificationContext';
import DatePicker from '../common/DatePicker';
import './MaterialRequisition.css';

const MaterialRequisition = () => {
  const navigate = useNavigate();
  const { showSuccess, showError } = useNotification();
  const [loading, setLoading] = useState(false);
  const [productionOrders, setProductionOrders] = useState([]);
  const [inventory, setInventory] = useState([]);
  const [formData, setFormData] = useState({
    productionOrderId: '',
    requisitionDate: new Date().toISOString().split('T')[0],
    items: [{ inventoryId: '', quantity: '' }],
    notes: ''
  });

  useEffect(() => {
    loadProductionOrders();
    loadInventory();
  }, []);

  const loadProductionOrders = async () => {
    try {
      const response = await productionService.getProductionOrders({ status: 'in_progress' });
      setProductionOrders(response.data.items || []);
    } catch (error) {
      showError('Failed to load production orders');
    }
  };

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
    
    if (!formData.productionOrderId) {
      showError('Please select a production order');
      return;
    }

    if (formData.items.some(item => !item.inventoryId || !item.quantity)) {
      showError('Please fill all item fields');
      return;
    }

    setLoading(true);
    try {
      await productionService.createMaterialRequisition({
        ...formData,
        items: formData.items.map(item => ({
          inventoryId: item.inventoryId,
          quantity: parseFloat(item.quantity)
        }))
      });
      showSuccess('Material requisition created successfully');
      navigate('/production/requisitions');
    } catch (error) {
      showError(error.response?.data?.message || 'Failed to create material requisition');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="material-requisition-container">
      <h2>Create Material Requisition</h2>
      <form onSubmit={handleSubmit} className="material-requisition-form">
        <div className="form-row">
          <div className="form-group">
            <label>Production Order *</label>
            <select
              value={formData.productionOrderId}
              onChange={(e) => setFormData({ ...formData, productionOrderId: e.target.value })}
              required
            >
              <option value="">Select Production Order</option>
              {productionOrders.map(order => (
                <option key={order.id} value={order.id}>
                  {order.orderNumber} - {order.productName}
                </option>
              ))}
            </select>
          </div>

          <DatePicker
            label="Requisition Date *"
            value={formData.requisitionDate}
            onChange={(value) => setFormData({ ...formData, requisitionDate: value })}
            required
          />
        </div>

        <div className="items-section">
          <div className="section-header">
            <h3>Required Materials</h3>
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
                <option value="">Select Material</option>
                {inventory.map(inv => (
                  <option key={inv.id} value={inv.id}>
                    {inv.name} ({inv.code}) - Available: {inv.quantity}
                  </option>
                ))}
              </select>

              <input
                type="number"
                step="0.01"
                placeholder="Quantity Required"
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
          <button type="button" className="btn btn-secondary" onClick={() => navigate('/production/requisitions')}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Creating...' : 'Create Requisition'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default MaterialRequisition;

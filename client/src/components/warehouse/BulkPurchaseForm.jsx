import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { warehouseService } from '../../services/warehouseService';
import { useNotification } from '../../context/NotificationContext';
import DatePicker from '../common/DatePicker';
import './BulkPurchaseForm.css';

const BulkPurchaseForm = () => {
  const navigate = useNavigate();
  const { showSuccess, showError } = useNotification();
  const [loading, setLoading] = useState(false);
  const [suppliers, setSuppliers] = useState([]);
  const [inventory, setInventory] = useState([]);
  const [formData, setFormData] = useState({
    supplierId: '',
    purchaseDate: new Date().toISOString().split('T')[0],
    items: [{ inventoryId: '', quantity: '', unitPrice: '' }],
    notes: ''
  });

  useEffect(() => {
    loadSuppliers();
    loadInventory();
  }, []);

  const loadSuppliers = async () => {
    try {
      const response = await warehouseService.getSuppliers();
      setSuppliers(response.data.items || []);
    } catch (error) {
      showError('Failed to load suppliers');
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
      items: [...formData.items, { inventoryId: '', quantity: '', unitPrice: '' }]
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
    if (field === 'inventoryId') {
      const selectedItem = inventory.find(inv => inv.id === value);
      if (selectedItem) {
        newItems[index].unitPrice = selectedItem.unitPrice || '';
      }
    }
    setFormData({ ...formData, items: newItems });
  };

  const calculateTotal = () => {
    return formData.items.reduce((sum, item) => {
      const qty = parseFloat(item.quantity) || 0;
      const price = parseFloat(item.unitPrice) || 0;
      return sum + (qty * price);
    }, 0);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.supplierId) {
      showError('Please select a supplier');
      return;
    }

    if (formData.items.some(item => !item.inventoryId || !item.quantity || !item.unitPrice)) {
      showError('Please fill all item fields');
      return;
    }

    setLoading(true);
    try {
      await warehouseService.createBulkPurchase({
        ...formData,
        items: formData.items.map(item => ({
          inventoryId: item.inventoryId,
          quantity: parseFloat(item.quantity),
          unitPrice: parseFloat(item.unitPrice)
        }))
      });
      showSuccess('Bulk purchase created successfully');
      navigate('/warehouse/purchases');
    } catch (error) {
      showError(error.response?.data?.message || 'Failed to create bulk purchase');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bulk-purchase-form-container">
      <h2>Create Bulk Purchase</h2>
      <form onSubmit={handleSubmit} className="bulk-purchase-form">
        <div className="form-row">
          <div className="form-group">
            <label>Supplier *</label>
            <select
              value={formData.supplierId}
              onChange={(e) => setFormData({ ...formData, supplierId: e.target.value })}
              required
            >
              <option value="">Select Supplier</option>
              {suppliers.map(supplier => (
                <option key={supplier.id} value={supplier.id}>
                  {supplier.name}
                </option>
              ))}
            </select>
          </div>

          <DatePicker
            label="Purchase Date *"
            value={formData.purchaseDate}
            onChange={(value) => setFormData({ ...formData, purchaseDate: value })}
            required
          />
        </div>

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
                    {inv.name} ({inv.code})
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

              <input
                type="number"
                step="0.01"
                placeholder="Unit Price"
                value={item.unitPrice}
                onChange={(e) => updateItem(index, 'unitPrice', e.target.value)}
                required
              />

              <span className="item-total">
                ₦{((parseFloat(item.quantity) || 0) * (parseFloat(item.unitPrice) || 0)).toLocaleString()}
              </span>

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

          <div className="total-section">
            <strong>Total: ₦{calculateTotal().toLocaleString()}</strong>
          </div>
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
          <button type="button" className="btn btn-secondary" onClick={() => navigate('/warehouse/purchases')}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Creating...' : 'Create Purchase'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default BulkPurchaseForm;

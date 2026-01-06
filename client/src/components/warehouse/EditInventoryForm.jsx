import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { warehouseService } from '../../services/warehouseService';
import { useNotification } from '../../context/NotificationContext';
import LoadingSpinner from '../common/LoadingSpinner';
import './InventoryForm.css';

const EditInventoryForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showSuccess, showError } = useNotification();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    unit: 'pcs',
    quantity: '',
    reorderLevel: '',
    unitPrice: '',
    location: '',
    categoryId: '',
    supplierId: ''
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    loadInventory();
  }, [id]);

  const loadInventory = async () => {
    try {
      setLoading(true);
      const response = await warehouseService.getInventoryById(id);
      const data = response.data;
      setFormData({
        name: data.name || '',
        description: data.description || '',
        unit: data.unit || 'pcs',
        quantity: data.quantity || '',
        reorderLevel: data.reorderLevel || '',
        unitPrice: data.unitPrice || '',
        location: data.location || '',
        categoryId: data.categoryId || '',
        supplierId: data.supplierId || ''
      });
    } catch (error) {
      showError('Failed to load inventory item');
    } finally {
      setLoading(false);
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.quantity) newErrors.quantity = 'Quantity is required';
    if (formData.quantity && parseFloat(formData.quantity) < 0) {
      newErrors.quantity = 'Quantity cannot be negative';
    }
    if (!formData.unitPrice) newErrors.unitPrice = 'Unit price is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSaving(true);
    try {
      await warehouseService.updateInventory(id, formData);
      showSuccess('Inventory item updated successfully');
      navigate('/warehouse/inventory');
    } catch (error) {
      showError(error.response?.data?.message || 'Failed to update inventory item');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="inventory-form-container">
      <h2>Edit Inventory Item</h2>
      <form onSubmit={handleSubmit} className="inventory-form">
        <div className="form-row">
          <div className="form-group">
            <label>Name *</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className={errors.name ? 'error' : ''}
            />
            {errors.name && <span className="error-message">{errors.name}</span>}
          </div>

          <div className="form-group">
            <label>Unit</label>
            <select
              value={formData.unit}
              onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
            >
              <option value="pcs">Pieces</option>
              <option value="kg">Kilograms</option>
              <option value="g">Grams</option>
              <option value="l">Liters</option>
              <option value="m">Meters</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label>Description</label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows="3"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Quantity *</label>
            <input
              type="number"
              step="0.01"
              value={formData.quantity}
              onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
              className={errors.quantity ? 'error' : ''}
            />
            {errors.quantity && <span className="error-message">{errors.quantity}</span>}
          </div>

          <div className="form-group">
            <label>Unit Price *</label>
            <input
              type="number"
              step="0.01"
              value={formData.unitPrice}
              onChange={(e) => setFormData({ ...formData, unitPrice: e.target.value })}
              className={errors.unitPrice ? 'error' : ''}
            />
            {errors.unitPrice && <span className="error-message">{errors.unitPrice}</span>}
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Reorder Level</label>
            <input
              type="number"
              step="0.01"
              value={formData.reorderLevel}
              onChange={(e) => setFormData({ ...formData, reorderLevel: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Location</label>
            <input
              type="text"
              value={formData.location}
              onChange={(e) => setFormData({ ...formData, location: e.target.value })}
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="button" className="btn btn-secondary" onClick={() => navigate('/warehouse/inventory')}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving...' : 'Save Changes'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditInventoryForm;

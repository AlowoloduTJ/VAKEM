import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { productionService } from '../../services/productionService';
import { useNotification } from '../../context/NotificationContext';
import DatePicker from '../common/DatePicker';
import './ProductionOrderForm.css';

const ProductionOrderForm = () => {
  const navigate = useNavigate();
  const { showSuccess, showError } = useNotification();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    productName: '',
    quantity: '',
    unit: 'pcs',
    plannedStartDate: '',
    plannedEndDate: '',
    notes: ''
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.productName) newErrors.productName = 'Product name is required';
    if (!formData.quantity) newErrors.quantity = 'Quantity is required';
    if (!formData.plannedStartDate) newErrors.plannedStartDate = 'Start date is required';
    if (!formData.plannedEndDate) newErrors.plannedEndDate = 'End date is required';
    if (formData.plannedEndDate && formData.plannedStartDate && 
        new Date(formData.plannedEndDate) < new Date(formData.plannedStartDate)) {
      newErrors.plannedEndDate = 'End date must be after start date';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setLoading(true);
    try {
      await productionService.createProductionOrder({
        ...formData,
        quantity: parseFloat(formData.quantity)
      });
      showSuccess('Production order created successfully');
      navigate('/production/orders');
    } catch (error) {
      showError(error.response?.data?.message || 'Failed to create production order');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="production-order-form-container">
      <h2>Create Production Order</h2>
      <form onSubmit={handleSubmit} className="production-order-form">
        <div className="form-row">
          <div className="form-group">
            <label>Product Name *</label>
            <input
              type="text"
              value={formData.productName}
              onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
              className={errors.productName ? 'error' : ''}
            />
            {errors.productName && <span className="error-message">{errors.productName}</span>}
          </div>

          <div className="form-row-inline">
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
              <label>Unit</label>
              <select
                value={formData.unit}
                onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
              >
                <option value="pcs">Pieces</option>
                <option value="kg">Kilograms</option>
                <option value="l">Liters</option>
              </select>
            </div>
          </div>
        </div>

        <div className="form-row">
          <DatePicker
            label="Planned Start Date *"
            value={formData.plannedStartDate}
            onChange={(value) => setFormData({ ...formData, plannedStartDate: value })}
            error={errors.plannedStartDate}
            required
          />

          <DatePicker
            label="Planned End Date *"
            value={formData.plannedEndDate}
            onChange={(value) => setFormData({ ...formData, plannedEndDate: value })}
            min={formData.plannedStartDate}
            error={errors.plannedEndDate}
            required
          />
        </div>

        <div className="form-group">
          <label>Notes</label>
          <textarea
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            rows="4"
          />
        </div>

        <div className="form-actions">
          <button type="button" className="btn btn-secondary" onClick={() => navigate('/production/orders')}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Creating...' : 'Create Order'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProductionOrderForm;

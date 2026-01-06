import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ledgerService } from '../../../services/ledgerService';
import { useNotification } from '../../../context/NotificationContext';
import './ReimbursementRequestForm.css';

const ReimbursementRequestForm = () => {
  const navigate = useNavigate();
  const { showSuccess, showError } = useNotification();
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    requestDate: new Date().toISOString().split('T')[0],
    category: '',
    description: '',
    amount: '',
    purpose: ''
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!formData.requestDate) newErrors.requestDate = 'Date is required';
    if (!formData.category) newErrors.category = 'Category is required';
    if (!formData.description) newErrors.description = 'Description is required';
    if (!formData.amount || parseFloat(formData.amount) <= 0) {
      newErrors.amount = 'Valid amount is required';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSaving(true);
    try {
      await ledgerService.createReimbursement({
        ...formData,
        amount: parseFloat(formData.amount)
      });
      showSuccess('Reimbursement request created successfully');
      navigate('/ledger/reimbursements');
    } catch (error) {
      showError(error.response?.data?.message || 'Failed to create reimbursement request');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="reimbursement-form-container">
      <h2>New Reimbursement Request</h2>
      <form onSubmit={handleSubmit} className="reimbursement-form">
        <div className="form-row">
          <div className="form-group">
            <label>Request Date *</label>
            <input
              type="date"
              value={formData.requestDate}
              onChange={(e) => setFormData({ ...formData, requestDate: e.target.value })}
              className={errors.requestDate ? 'error' : ''}
            />
            {errors.requestDate && <span className="error-message">{errors.requestDate}</span>}
          </div>

          <div className="form-group">
            <label>Category *</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className={errors.category ? 'error' : ''}
            >
              <option value="">Select Category</option>
              <option value="travel">Travel</option>
              <option value="meals">Meals</option>
              <option value="supplies">Supplies</option>
              <option value="other">Other</option>
            </select>
            {errors.category && <span className="error-message">{errors.category}</span>}
          </div>
        </div>

        <div className="form-group">
          <label>Description *</label>
          <textarea
            value={formData.description}
            onChange={(e) => setFormData({ ...formData, description: e.target.value })}
            rows="3"
            className={errors.description ? 'error' : ''}
          />
          {errors.description && <span className="error-message">{errors.description}</span>}
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Amount *</label>
            <input
              type="number"
              step="0.01"
              value={formData.amount}
              onChange={(e) => setFormData({ ...formData, amount: e.target.value })}
              className={errors.amount ? 'error' : ''}
            />
            {errors.amount && <span className="error-message">{errors.amount}</span>}
          </div>

          <div className="form-group">
            <label>Purpose</label>
            <input
              type="text"
              value={formData.purpose}
              onChange={(e) => setFormData({ ...formData, purpose: e.target.value })}
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="button" className="btn btn-secondary" onClick={() => navigate('/ledger/reimbursements')}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Submitting...' : 'Submit Request'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ReimbursementRequestForm;

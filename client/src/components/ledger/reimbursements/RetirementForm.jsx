import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ledgerService } from '../../../services/ledgerService';
import { useNotification } from '../../../context/NotificationContext';
import './RetirementForm.css';

const RetirementForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showSuccess, showError } = useNotification();
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    retirementDate: new Date().toISOString().split('T')[0],
    receipts: [],
    notes: ''
  });
  const [errors, setErrors] = useState({});

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    setFormData({ ...formData, receipts: files });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.retirementDate) newErrors.retirementDate = 'Date is required';
    if (formData.receipts.length === 0) newErrors.receipts = 'At least one receipt is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSaving(true);
    try {
      const formDataToSend = new FormData();
      formDataToSend.append('retirementDate', formData.retirementDate);
      formDataToSend.append('notes', formData.notes);
      formData.receipts.forEach((file, index) => {
        formDataToSend.append(`receipts`, file);
      });

      await ledgerService.createRetirement(id, formDataToSend);
      showSuccess('Retirement submitted successfully');
      navigate(`/ledger/reimbursements/${id}`);
    } catch (error) {
      showError(error.response?.data?.message || 'Failed to submit retirement');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="retirement-form-container">
      <h2>Submit Retirement</h2>
      <form onSubmit={handleSubmit} className="retirement-form">
        <div className="form-group">
          <label>Retirement Date *</label>
          <input
            type="date"
            value={formData.retirementDate}
            onChange={(e) => setFormData({ ...formData, retirementDate: e.target.value })}
            className={errors.retirementDate ? 'error' : ''}
          />
          {errors.retirementDate && <span className="error-message">{errors.retirementDate}</span>}
        </div>

        <div className="form-group">
          <label>Receipts * (JPEG, PDF, PNG, JPG)</label>
          <input
            type="file"
            multiple
            accept=".jpeg,.jpg,.png,.pdf"
            onChange={handleFileChange}
            className={errors.receipts ? 'error' : ''}
          />
          {errors.receipts && <span className="error-message">{errors.receipts}</span>}
          {formData.receipts.length > 0 && (
            <div className="file-list">
              {formData.receipts.map((file, index) => (
                <span key={index} className="file-name">{file.name}</span>
              ))}
            </div>
          )}
        </div>

        <div className="form-group">
          <label>Notes</label>
          <textarea
            value={formData.notes}
            onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
            rows="4"
            placeholder="Additional notes about the retirement..."
          />
        </div>

        <div className="form-actions">
          <button type="button" className="btn btn-secondary" onClick={() => navigate(`/ledger/reimbursements/${id}`)}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Submitting...' : 'Submit Retirement'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default RetirementForm;

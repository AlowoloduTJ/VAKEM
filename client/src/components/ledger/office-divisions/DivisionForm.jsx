import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ledgerService } from '../../../services/ledgerService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import './DivisionForm.css';

const DivisionForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showSuccess, showError } = useNotification();
  const [loading, setLoading] = useState(!!id);
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    description: '',
    manager: '',
    budget: ''
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (id) {
      loadDivision();
    }
  }, [id]);

  const loadDivision = async () => {
    try {
      setLoading(true);
      const response = await ledgerService.getDivisionById(id);
      setFormData({
        name: response.data.name || '',
        code: response.data.code || '',
        description: response.data.description || '',
        manager: response.data.manager || '',
        budget: response.data.budget || ''
      });
    } catch (error) {
      showError('Failed to load division');
    } finally {
      setLoading(false);
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name) newErrors.name = 'Name is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setSaving(true);
    try {
      if (id) {
        await ledgerService.updateDivision(id, {
          ...formData,
          budget: parseFloat(formData.budget) || 0
        });
        showSuccess('Division updated successfully');
      } else {
        await ledgerService.createDivision({
          ...formData,
          budget: parseFloat(formData.budget) || 0
        });
        showSuccess('Division created successfully');
      }
      navigate('/ledger/divisions');
    } catch (error) {
      showError(error.response?.data?.message || `Failed to ${id ? 'update' : 'create'} division`);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="division-form-container">
      <h2>{id ? 'Edit' : 'Add'} Division</h2>
      <form onSubmit={handleSubmit} className="division-form">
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
            <label>Code</label>
            <input
              type="text"
              value={formData.code}
              onChange={(e) => setFormData({ ...formData, code: e.target.value })}
            />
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
            <label>Manager</label>
            <input
              type="text"
              value={formData.manager}
              onChange={(e) => setFormData({ ...formData, manager: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label>Budget</label>
            <input
              type="number"
              step="0.01"
              value={formData.budget}
              onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="button" className="btn btn-secondary" onClick={() => navigate('/ledger/divisions')}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving...' : id ? 'Update Division' : 'Create Division'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default DivisionForm;

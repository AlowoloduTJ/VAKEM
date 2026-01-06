import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ledgerService } from '../../../services/ledgerService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import './ExpenseForm.css';

const ExpenseForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showSuccess, showError } = useNotification();
  const [loading, setLoading] = useState(!!id);
  const [saving, setSaving] = useState(false);
  const [categories, setCategories] = useState([]);
  const [formData, setFormData] = useState({
    expenseDate: new Date().toISOString().split('T')[0],
    category: '',
    description: '',
    amount: '',
    vendor: '',
    paymentMethod: 'cash',
    receipt: null
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    loadCategories();
    if (id) {
      loadExpense();
    }
  }, [id]);

  const loadCategories = async () => {
    try {
      const response = await ledgerService.getExpenseCategories();
      setCategories(response.data || []);
    } catch (error) {
      showError('Failed to load categories');
    }
  };

  const loadExpense = async () => {
    try {
      setLoading(true);
      const response = await ledgerService.getExpenseById(id);
      const data = response.data;
      setFormData({
        expenseDate: data.expenseDate ? new Date(data.expenseDate).toISOString().split('T')[0] : new Date().toISOString().split('T')[0],
        category: data.category || '',
        description: data.description || '',
        amount: data.amount || '',
        vendor: data.vendor || '',
        paymentMethod: data.paymentMethod || 'cash',
        receipt: null
      });
    } catch (error) {
      showError('Failed to load expense');
    } finally {
      setLoading(false);
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.expenseDate) newErrors.expenseDate = 'Date is required';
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
      const submitData = {
        ...formData,
        amount: parseFloat(formData.amount)
      };
      
      if (id) {
        await ledgerService.updateExpense(id, submitData);
        showSuccess('Expense updated successfully');
      } else {
        await ledgerService.createExpense(submitData);
        showSuccess('Expense created successfully');
      }
      navigate('/ledger/expenses');
    } catch (error) {
      showError(error.response?.data?.message || `Failed to ${id ? 'update' : 'create'} expense`);
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="expense-form-container">
      <h2>{id ? 'Edit' : 'Add'} Expense</h2>
      <form onSubmit={handleSubmit} className="expense-form">
        <div className="form-row">
          <div className="form-group">
            <label>Date *</label>
            <input
              type="date"
              value={formData.expenseDate}
              onChange={(e) => setFormData({ ...formData, expenseDate: e.target.value })}
              className={errors.expenseDate ? 'error' : ''}
            />
            {errors.expenseDate && <span className="error-message">{errors.expenseDate}</span>}
          </div>

          <div className="form-group">
            <label>Category *</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({ ...formData, category: e.target.value })}
              className={errors.category ? 'error' : ''}
            >
              <option value="">Select Category</option>
              {categories.map((cat) => (
                <option key={cat.id} value={cat.name}>{cat.name}</option>
              ))}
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
            <label>Vendor</label>
            <input
              type="text"
              value={formData.vendor}
              onChange={(e) => setFormData({ ...formData, vendor: e.target.value })}
            />
          </div>
        </div>

        <div className="form-group">
          <label>Payment Method</label>
          <select
            value={formData.paymentMethod}
            onChange={(e) => setFormData({ ...formData, paymentMethod: e.target.value })}
          >
            <option value="cash">Cash</option>
            <option value="bank">Bank Transfer</option>
            <option value="cheque">Cheque</option>
            <option value="card">Card</option>
          </select>
        </div>

        <div className="form-actions">
          <button type="button" className="btn btn-secondary" onClick={() => navigate('/ledger/expenses')}>
            Cancel
          </button>
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving...' : id ? 'Update Expense' : 'Create Expense'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default ExpenseForm;

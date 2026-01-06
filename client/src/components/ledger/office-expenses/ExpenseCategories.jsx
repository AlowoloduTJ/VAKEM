import React, { useState, useEffect } from 'react';
import { ledgerService } from '../../../services/ledgerService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import Table from '../../common/Table';
import './ExpenseCategories.css';

const ExpenseCategories = () => {
  const { showError } = useNotification();
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    try {
      setLoading(true);
      const response = await ledgerService.getExpenseCategories();
      setCategories(response.data || []);
    } catch (error) {
      showError('Failed to load categories');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: 'name', label: 'Category Name' },
    { key: 'description', label: 'Description' },
    { 
      key: 'totalExpenses', 
      label: 'Total Expenses',
      render: (row) => `₦${parseFloat(row.totalExpenses || 0).toLocaleString()}`
    }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="expense-categories">
      <h2>Expense Categories</h2>
      <Table data={categories} columns={columns} />
    </div>
  );
};

export default ExpenseCategories;

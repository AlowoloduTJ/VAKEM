import React, { useState, useEffect } from 'react';
import { ledgerService } from '../../../services/ledgerService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import Table from '../../common/Table';
import './RecurringExpenses.css';

const RecurringExpenses = () => {
  const { showError } = useNotification();
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadRecurringExpenses();
  }, []);

  const loadRecurringExpenses = async () => {
    try {
      setLoading(true);
      const response = await ledgerService.getRecurringExpenses();
      setExpenses(response.data || []);
    } catch (error) {
      showError('Failed to load recurring expenses');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'category', label: 'Category' },
    { 
      key: 'amount', 
      label: 'Amount',
      render: (row) => `₦${parseFloat(row.amount || 0).toLocaleString()}`
    },
    { key: 'frequency', label: 'Frequency' },
    { key: 'nextDueDate', label: 'Next Due Date', render: (row) => row.nextDueDate ? new Date(row.nextDueDate).toLocaleDateString() : '-' },
    { key: 'status', label: 'Status' }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="recurring-expenses">
      <h2>Recurring Expenses</h2>
      <Table data={expenses} columns={columns} />
    </div>
  );
};

export default RecurringExpenses;

import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { ledgerService } from '../../../services/ledgerService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import Table from '../../common/Table';
import DatePicker from '../../common/DatePicker';
import './DivisionExpenses.css';

const DivisionExpenses = () => {
  const { id } = useParams();
  const { showError } = useNotification();
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });

  useEffect(() => {
    loadExpenses();
  }, [id, pagination.page, startDate, endDate]);

  const loadExpenses = async () => {
    try {
      setLoading(true);
      const response = await ledgerService.getDivisionExpenses(id, {
        page: pagination.page,
        limit: pagination.limit,
        startDate: startDate || undefined,
        endDate: endDate || undefined
      });
      
      setExpenses(response.data.items || []);
      setPagination(prev => ({
        ...prev,
        total: response.data.pagination?.total || 0,
        pages: response.data.pagination?.pages || 1
      }));
    } catch (error) {
      showError('Failed to load expenses');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: 'expenseDate', label: 'Date', render: (row) => new Date(row.expenseDate).toLocaleDateString() },
    { key: 'category', label: 'Category' },
    { key: 'description', label: 'Description' },
    { 
      key: 'amount', 
      label: 'Amount',
      render: (row) => `₦${parseFloat(row.amount || 0).toLocaleString()}`
    },
    { key: 'status', label: 'Status' }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="division-expenses">
      <div className="expenses-header">
        <h2>Division Expenses</h2>
        <div className="date-filters">
          <DatePicker
            label="Start Date"
            value={startDate}
            onChange={setStartDate}
          />
          <DatePicker
            label="End Date"
            value={endDate}
            onChange={setEndDate}
            min={startDate}
          />
        </div>
      </div>

      <Table
        data={expenses}
        columns={columns}
        pagination={pagination}
        onPageChange={(page) => setPagination(prev => ({ ...prev, page }))}
      />
    </div>
  );
};

export default DivisionExpenses;

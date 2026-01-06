import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { ledgerService } from '../../../services/ledgerService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import Table from '../../common/Table';
import DatePicker from '../../common/DatePicker';
import './CustomerTransactions.css';

const CustomerTransactions = () => {
  const { id } = useParams();
  const { showError } = useNotification();
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });

  useEffect(() => {
    loadTransactions();
  }, [id, pagination.page, startDate, endDate]);

  const loadTransactions = async () => {
    try {
      setLoading(true);
      const response = await ledgerService.getCustomerTransactions(id, {
        page: pagination.page,
        limit: pagination.limit,
        startDate: startDate || undefined,
        endDate: endDate || undefined
      });
      
      setTransactions(response.data.items || []);
      setPagination(prev => ({
        ...prev,
        total: response.data.pagination?.total || 0,
        pages: response.data.pagination?.pages || 1
      }));
    } catch (error) {
      showError('Failed to load transactions');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: 'transactionDate', label: 'Date', render: (row) => new Date(row.transactionDate).toLocaleDateString() },
    { key: 'type', label: 'Type' },
    { key: 'description', label: 'Description' },
    { 
      key: 'debit', 
      label: 'Debit',
      render: (row) => row.debit ? `₦${parseFloat(row.debit).toLocaleString()}` : '-'
    },
    { 
      key: 'credit', 
      label: 'Credit',
      render: (row) => row.credit ? `₦${parseFloat(row.credit).toLocaleString()}` : '-'
    },
    { 
      key: 'balance', 
      label: 'Balance',
      render: (row) => `₦${parseFloat(row.balance || 0).toLocaleString()}`
    }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="customer-transactions">
      <div className="transactions-header">
        <h2>Customer Transactions</h2>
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
        data={transactions}
        columns={columns}
        pagination={pagination}
        onPageChange={(page) => setPagination(prev => ({ ...prev, page }))}
      />
    </div>
  );
};

export default CustomerTransactions;

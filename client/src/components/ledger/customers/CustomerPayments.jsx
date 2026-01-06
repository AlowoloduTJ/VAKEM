import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ledgerService } from '../../../services/ledgerService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import Table from '../../common/Table';
import DatePicker from '../../common/DatePicker';
import './CustomerPayments.css';

const CustomerPayments = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showError } = useNotification();
  const [payments, setPayments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });

  useEffect(() => {
    loadPayments();
  }, [id, pagination.page, startDate, endDate]);

  const loadPayments = async () => {
    try {
      setLoading(true);
      const response = await ledgerService.getCustomerPayments(id, {
        page: pagination.page,
        limit: pagination.limit,
        startDate: startDate || undefined,
        endDate: endDate || undefined
      });
      
      setPayments(response.data.items || []);
      setPagination(prev => ({
        ...prev,
        total: response.data.pagination?.total || 0,
        pages: response.data.pagination?.pages || 1
      }));
    } catch (error) {
      showError('Failed to load payments');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: 'paymentNumber', label: 'Payment #' },
    { key: 'paymentDate', label: 'Date', render: (row) => new Date(row.paymentDate).toLocaleDateString() },
    { 
      key: 'amount', 
      label: 'Amount',
      render: (row) => `₦${parseFloat(row.amount || 0).toLocaleString()}`
    },
    { key: 'paymentMethod', label: 'Payment Method' },
    { key: 'reference', label: 'Reference' },
    { key: 'status', label: 'Status' }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="customer-payments">
      <div className="payments-header">
        <h2>Customer Payments</h2>
        <div className="header-actions">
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
          <button className="btn btn-primary" onClick={() => navigate(`/ledger/customers/${id}/payments/add`)}>
            + Record Payment
          </button>
        </div>
      </div>

      <Table
        data={payments}
        columns={columns}
        pagination={pagination}
        onPageChange={(page) => setPagination(prev => ({ ...prev, page }))}
      />
    </div>
  );
};

export default CustomerPayments;

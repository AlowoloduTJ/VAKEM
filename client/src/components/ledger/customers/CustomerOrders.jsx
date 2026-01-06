import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ledgerService } from '../../../services/ledgerService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import Table from '../../common/Table';
import DatePicker from '../../common/DatePicker';
import './CustomerOrders.css';

const CustomerOrders = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showError } = useNotification();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });

  useEffect(() => {
    loadOrders();
  }, [id, pagination.page, startDate, endDate]);

  const loadOrders = async () => {
    try {
      setLoading(true);
      const response = await ledgerService.getCustomerOrders(id, {
        page: pagination.page,
        limit: pagination.limit,
        startDate: startDate || undefined,
        endDate: endDate || undefined
      });
      
      setOrders(response.data.items || []);
      setPagination(prev => ({
        ...prev,
        total: response.data.pagination?.total || 0,
        pages: response.data.pagination?.pages || 1
      }));
    } catch (error) {
      showError('Failed to load orders');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: 'orderNumber', label: 'Order #' },
    { key: 'orderDate', label: 'Date', render: (row) => new Date(row.orderDate).toLocaleDateString() },
    { 
      key: 'totalAmount', 
      label: 'Amount',
      render: (row) => `₦${parseFloat(row.totalAmount || 0).toLocaleString()}`
    },
    { key: 'status', label: 'Status' },
    { 
      key: 'actions', 
      label: 'Actions',
      render: (row) => (
        <button className="btn-small btn-primary" onClick={() => navigate(`/orders/${row.id}`)}>
          View
        </button>
      )
    }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="customer-orders">
      <div className="orders-header">
        <h2>Customer Orders</h2>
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
        </div>
      </div>

      <Table
        data={orders}
        columns={columns}
        pagination={pagination}
        onPageChange={(page) => setPagination(prev => ({ ...prev, page }))}
      />
    </div>
  );
};

export default CustomerOrders;

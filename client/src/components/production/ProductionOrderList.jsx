import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { productionService } from '../../services/productionService';
import { useNotification } from '../../context/NotificationContext';
import LoadingSpinner from '../common/LoadingSpinner';
import Table from '../common/Table';
import SearchBar from '../common/SearchBar';
import FilterDropdown from '../common/FilterDropdown';
import './ProductionOrderList.css';

const ProductionOrderList = () => {
  const navigate = useNavigate();
  const { showError } = useNotification();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });

  useEffect(() => {
    loadOrders();
  }, [pagination.page, search, statusFilter]);

  const loadOrders = async () => {
    try {
      setLoading(true);
      // Mock data - replace with actual API call
      const mockOrders = [
        { id: '1', orderNumber: 'PO-001', productName: 'Product A', quantity: 100, status: 'in_progress', plannedStartDate: '2024-01-15', plannedEndDate: '2024-01-20' },
        { id: '2', orderNumber: 'PO-002', productName: 'Product B', quantity: 50, status: 'planned', plannedStartDate: '2024-01-18', plannedEndDate: '2024-01-25' }
      ];
      setOrders(mockOrders);
      setPagination(prev => ({ ...prev, total: mockOrders.length, pages: 1 }));
    } catch (error) {
      showError('Failed to load production orders');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: 'orderNumber', label: 'Order #' },
    { key: 'productName', label: 'Product' },
    { key: 'quantity', label: 'Quantity' },
    { key: 'plannedStartDate', label: 'Start Date', render: (row) => new Date(row.plannedStartDate).toLocaleDateString() },
    { key: 'plannedEndDate', label: 'End Date', render: (row) => new Date(row.plannedEndDate).toLocaleDateString() },
    { key: 'status', label: 'Status' }
  ];

  const statusOptions = [
    { value: '', label: 'All Status' },
    { value: 'planned', label: 'Planned' },
    { value: 'in_progress', label: 'In Progress' },
    { value: 'completed', label: 'Completed' },
    { value: 'on_hold', label: 'On Hold' },
    { value: 'cancelled', label: 'Cancelled' }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="production-order-list">
      <div className="list-header">
        <h2>Production Orders</h2>
        <button className="btn btn-primary" onClick={() => navigate('/production/orders/add')}>
          + New Order
        </button>
      </div>

      <div className="list-filters">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search orders..."
        />
        <FilterDropdown
          value={statusFilter}
          onChange={setStatusFilter}
          options={statusOptions}
          label="Status"
        />
      </div>

      <Table
        data={orders}
        columns={columns}
        pagination={pagination}
        onPageChange={(page) => setPagination(prev => ({ ...prev, page }))}
        onRowClick={(row) => navigate(`/production/orders/${row.id}`)}
      />
    </div>
  );
};

export default ProductionOrderList;

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { warehouseService } from '../../services/warehouseService';
import { useNotification } from '../../context/NotificationContext';
import LoadingSpinner from '../common/LoadingSpinner';
import Table from '../common/Table';
import SearchBar from '../common/SearchBar';
import FilterDropdown from '../common/FilterDropdown';
import './BulkPurchaseList.css';

const BulkPurchaseList = () => {
  const navigate = useNavigate();
  const { showError } = useNotification();
  const [purchases, setPurchases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });

  useEffect(() => {
    loadPurchases();
  }, [pagination.page, search, statusFilter]);

  const loadPurchases = async () => {
    try {
      setLoading(true);
      const response = await warehouseService.getBulkPurchases({
        page: pagination.page,
        limit: pagination.limit,
        search,
        status: statusFilter || undefined
      });
      
      setPurchases(response.data.items || []);
      setPagination(prev => ({
        ...prev,
        total: response.data.pagination?.total || 0,
        pages: response.data.pagination?.pages || 1
      }));
    } catch (error) {
      showError('Failed to load bulk purchases');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: 'purchaseNumber', label: 'Purchase #' },
    { key: 'supplier', label: 'Supplier', render: (row) => row.supplier?.name || 'N/A' },
    { key: 'purchaseDate', label: 'Date', render: (row) => new Date(row.purchaseDate).toLocaleDateString() },
    { key: 'totalAmount', label: 'Total Amount', render: (row) => `₦${parseFloat(row.totalAmount).toLocaleString()}` },
    { key: 'status', label: 'Status' }
  ];

  const statusOptions = [
    { value: '', label: 'All Status' },
    { value: 'pending', label: 'Pending' },
    { value: 'approved', label: 'Approved' },
    { value: 'received', label: 'Received' },
    { value: 'cancelled', label: 'Cancelled' }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="bulk-purchase-list">
      <div className="list-header">
        <h2>Bulk Purchases</h2>
        <button className="btn btn-primary" onClick={() => navigate('/warehouse/purchases/add')}>
          + New Purchase
        </button>
      </div>

      <div className="list-filters">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search purchases..."
        />
        <FilterDropdown
          value={statusFilter}
          onChange={setStatusFilter}
          options={statusOptions}
          label="Status"
        />
      </div>

      <Table
        data={purchases}
        columns={columns}
        pagination={pagination}
        onPageChange={(page) => setPagination(prev => ({ ...prev, page }))}
        onRowClick={(row) => navigate(`/warehouse/purchases/${row.id}`)}
      />
    </div>
  );
};

export default BulkPurchaseList;

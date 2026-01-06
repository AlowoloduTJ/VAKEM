import React, { useState, useEffect } from 'react';
import { warehouseService } from '../../services/warehouseService';
import { useNotification } from '../../context/NotificationContext';
import LoadingSpinner from '../common/LoadingSpinner';
import Table from '../common/Table';
import SearchBar from '../common/SearchBar';
import FilterDropdown from '../common/FilterDropdown';
import './StockTransferHistory.css';

const StockTransferHistory = () => {
  const { showError } = useNotification();
  const [transfers, setTransfers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });

  useEffect(() => {
    loadTransfers();
  }, [pagination.page, search, statusFilter]);

  const loadTransfers = async () => {
    try {
      setLoading(true);
      const response = await warehouseService.getStockTransfers({
        page: pagination.page,
        limit: pagination.limit,
        search,
        status: statusFilter || undefined
      });
      
      setTransfers(response.data.items || []);
      setPagination(prev => ({
        ...prev,
        total: response.data.pagination?.total || 0,
        pages: response.data.pagination?.pages || 1
      }));
    } catch (error) {
      showError('Failed to load stock transfers');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: 'transferNumber', label: 'Transfer #' },
    { key: 'fromLocation', label: 'From' },
    { key: 'toLocation', label: 'To' },
    { key: 'transferDate', label: 'Date', render: (row) => new Date(row.transferDate).toLocaleDateString() },
    { key: 'status', label: 'Status' }
  ];

  const statusOptions = [
    { value: '', label: 'All Status' },
    { value: 'pending', label: 'Pending' },
    { value: 'in_transit', label: 'In Transit' },
    { value: 'completed', label: 'Completed' },
    { value: 'cancelled', label: 'Cancelled' }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="stock-transfer-history">
      <div className="list-header">
        <h2>Stock Transfer History</h2>
      </div>

      <div className="list-filters">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search transfers..."
        />
        <FilterDropdown
          value={statusFilter}
          onChange={setStatusFilter}
          options={statusOptions}
          label="Status"
        />
      </div>

      <Table
        data={transfers}
        columns={columns}
        pagination={pagination}
        onPageChange={(page) => setPagination(prev => ({ ...prev, page }))}
      />
    </div>
  );
};

export default StockTransferHistory;

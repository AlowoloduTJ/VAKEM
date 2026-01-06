import React, { useState, useEffect } from 'react';
import { productionService } from '../../services/productionService';
import { useNotification } from '../../context/NotificationContext';
import LoadingSpinner from '../common/LoadingSpinner';
import Table from '../common/Table';
import SearchBar from '../common/SearchBar';
import FilterDropdown from '../common/FilterDropdown';
import './FinishedGoods.css';

const FinishedGoods = () => {
  const { showError } = useNotification();
  const [goods, setGoods] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });

  useEffect(() => {
    loadFinishedGoods();
  }, [pagination.page, search, statusFilter]);

  const loadFinishedGoods = async () => {
    try {
      setLoading(true);
      const response = await productionService.getFinishedGoods({
        page: pagination.page,
        limit: pagination.limit,
        search,
        status: statusFilter || undefined
      });
      
      setGoods(response.data.items || []);
      setPagination(prev => ({
        ...prev,
        total: response.data.pagination?.total || 0,
        pages: response.data.pagination?.pages || 1
      }));
    } catch (error) {
      showError('Failed to load finished goods');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: 'batchNumber', label: 'Batch #' },
    { key: 'productName', label: 'Product' },
    { key: 'quantity', label: 'Quantity' },
    { key: 'productionDate', label: 'Production Date', render: (row) => new Date(row.productionDate).toLocaleDateString() },
    { key: 'qualityStatus', label: 'Quality Status' },
    { key: 'status', label: 'Status' }
  ];

  const statusOptions = [
    { value: '', label: 'All Status' },
    { value: 'pending', label: 'Pending' },
    { value: 'ready', label: 'Ready' },
    { value: 'dispatched', label: 'Dispatched' },
    { value: 'sold', label: 'Sold' }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="finished-goods">
      <div className="list-header">
        <h2>Finished Goods</h2>
      </div>

      <div className="list-filters">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search finished goods..."
        />
        <FilterDropdown
          value={statusFilter}
          onChange={setStatusFilter}
          options={statusOptions}
          label="Status"
        />
      </div>

      <Table
        data={goods}
        columns={columns}
        pagination={pagination}
        onPageChange={(page) => setPagination(prev => ({ ...prev, page }))}
      />
    </div>
  );
};

export default FinishedGoods;

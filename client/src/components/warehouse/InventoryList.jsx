import React, { useState, useEffect } from 'react';
import { warehouseService } from '../../services/warehouseService';
import { useNotification } from '../../context/NotificationContext';
import LoadingSpinner from '../common/LoadingSpinner';
import Table from '../common/Table';
import SearchBar from '../common/SearchBar';
import FilterDropdown from '../common/FilterDropdown';
import './InventoryList.css';

const InventoryList = () => {
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });
  const { showError } = useNotification();

  useEffect(() => {
    loadInventory();
  }, [pagination.page, search, statusFilter]);

  const loadInventory = async () => {
    try {
      setLoading(true);
      const response = await warehouseService.getInventory({
        page: pagination.page,
        limit: pagination.limit,
        search,
        status: statusFilter || undefined
      });
      
      setInventory(response.data.items);
      setPagination(prev => ({
        ...prev,
        total: response.data.pagination.total,
        pages: response.data.pagination.pages
      }));
    } catch (error) {
      showError('Failed to load inventory');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: 'code', label: 'Code' },
    { key: 'name', label: 'Name' },
    { key: 'quantity', label: 'Quantity' },
    { key: 'unit', label: 'Unit' },
    { key: 'unitPrice', label: 'Unit Price' },
    { key: 'status', label: 'Status' },
    { key: 'location', label: 'Location' }
  ];

  const statusOptions = [
    { value: '', label: 'All Status' },
    { value: 'in_stock', label: 'In Stock' },
    { value: 'low_stock', label: 'Low Stock' },
    { value: 'out_of_stock', label: 'Out of Stock' },
    { value: 'reserved', label: 'Reserved' }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="inventory-list">
      <div className="inventory-header">
        <h2>Inventory Management</h2>
        <button className="btn btn-primary" onClick={() => window.location.href = '/warehouse/inventory/add'}>
          Add Inventory
        </button>
      </div>

      <div className="inventory-filters">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search inventory..."
        />
        <FilterDropdown
          value={statusFilter}
          onChange={setStatusFilter}
          options={statusOptions}
          label="Status"
        />
      </div>

      <Table
        data={inventory}
        columns={columns}
        pagination={pagination}
        onPageChange={(page) => setPagination(prev => ({ ...prev, page }))}
      />
    </div>
  );
};

export default InventoryList;

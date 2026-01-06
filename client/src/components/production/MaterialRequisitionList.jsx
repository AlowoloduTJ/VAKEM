import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { productionService } from '../../services/productionService';
import { useNotification } from '../../context/NotificationContext';
import LoadingSpinner from '../common/LoadingSpinner';
import Table from '../common/Table';
import SearchBar from '../common/SearchBar';
import FilterDropdown from '../common/FilterDropdown';
import './MaterialRequisitionList.css';

const MaterialRequisitionList = () => {
  const navigate = useNavigate();
  const { showError } = useNotification();
  const [requisitions, setRequisitions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });

  useEffect(() => {
    loadRequisitions();
  }, [pagination.page, search, statusFilter]);

  const loadRequisitions = async () => {
    try {
      setLoading(true);
      // Mock data - replace with actual API call
      const mockRequisitions = [
        { id: '1', requisitionNumber: 'MR-001', productionOrder: { orderNumber: 'PO-001' }, status: 'pending', requisitionDate: '2024-01-15' },
        { id: '2', requisitionNumber: 'MR-002', productionOrder: { orderNumber: 'PO-002' }, status: 'approved', requisitionDate: '2024-01-14' }
      ];
      setRequisitions(mockRequisitions);
      setPagination(prev => ({ ...prev, total: mockRequisitions.length, pages: 1 }));
    } catch (error) {
      showError('Failed to load material requisitions');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: 'requisitionNumber', label: 'Requisition #' },
    { key: 'productionOrder', label: 'Production Order', render: (row) => row.productionOrder?.orderNumber || 'N/A' },
    { key: 'requisitionDate', label: 'Date', render: (row) => new Date(row.requisitionDate).toLocaleDateString() },
    { key: 'status', label: 'Status' }
  ];

  const statusOptions = [
    { value: '', label: 'All Status' },
    { value: 'pending', label: 'Pending' },
    { value: 'approved', label: 'Approved' },
    { value: 'issued', label: 'Issued' },
    { value: 'rejected', label: 'Rejected' }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="material-requisition-list">
      <div className="list-header">
        <h2>Material Requisitions</h2>
        <button className="btn btn-primary" onClick={() => navigate('/production/requisitions/add')}>
          + New Requisition
        </button>
      </div>

      <div className="list-filters">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search requisitions..."
        />
        <FilterDropdown
          value={statusFilter}
          onChange={setStatusFilter}
          options={statusOptions}
          label="Status"
        />
      </div>

      <Table
        data={requisitions}
        columns={columns}
        pagination={pagination}
        onPageChange={(page) => setPagination(prev => ({ ...prev, page }))}
        onRowClick={(row) => navigate(`/production/requisitions/${row.id}`)}
      />
    </div>
  );
};

export default MaterialRequisitionList;

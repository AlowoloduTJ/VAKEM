import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { warehouseService } from '../../services/warehouseService';
import { useNotification } from '../../context/NotificationContext';
import LoadingSpinner from '../common/LoadingSpinner';
import Table from '../common/Table';
import SearchBar from '../common/SearchBar';
import ConfirmDialog from '../common/ConfirmDialog';
import './SupplierList.css';

const SupplierList = () => {
  const navigate = useNavigate();
  const { showError, showSuccess } = useNotification();
  const [suppliers, setSuppliers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deleteId, setDeleteId] = useState(null);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });

  useEffect(() => {
    loadSuppliers();
  }, [pagination.page, search]);

  const loadSuppliers = async () => {
    try {
      setLoading(true);
      const response = await warehouseService.getSuppliers({
        page: pagination.page,
        limit: pagination.limit,
        search
      });
      
      setSuppliers(response.data.items || []);
      setPagination(prev => ({
        ...prev,
        total: response.data.pagination?.total || 0,
        pages: response.data.pagination?.pages || 1
      }));
    } catch (error) {
      showError('Failed to load suppliers');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      await warehouseService.deleteSupplier(deleteId);
      showSuccess('Supplier deleted successfully');
      setDeleteId(null);
      loadSuppliers();
    } catch (error) {
      showError(error.response?.data?.message || 'Failed to delete supplier');
    }
  };

  const columns = [
    { key: 'code', label: 'Code' },
    { key: 'name', label: 'Name' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    { key: 'contactPerson', label: 'Contact Person' },
    { key: 'status', label: 'Status' },
    { 
      key: 'actions', 
      label: 'Actions',
      render: (row) => (
        <div className="action-buttons">
          <button className="btn-small btn-primary" onClick={() => navigate(`/warehouse/suppliers/${row.id}/edit`)}>
            Edit
          </button>
          <button className="btn-small btn-danger" onClick={() => setDeleteId(row.id)}>
            Delete
          </button>
        </div>
      )
    }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="supplier-list">
      <div className="list-header">
        <h2>Suppliers</h2>
        <button className="btn btn-primary" onClick={() => navigate('/warehouse/suppliers/add')}>
          + Add Supplier
        </button>
      </div>

      <div className="list-filters">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search suppliers..."
        />
      </div>

      <Table
        data={suppliers}
        columns={columns}
        pagination={pagination}
        onPageChange={(page) => setPagination(prev => ({ ...prev, page }))}
      />

      <ConfirmDialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        title="Delete Supplier"
        message="Are you sure you want to delete this supplier?"
        confirmText="Delete"
        cancelText="Cancel"
        type="danger"
      />
    </div>
  );
};

export default SupplierList;

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { adminService } from '../../../services/adminService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import Table from '../../common/Table';
import SearchBar from '../../common/SearchBar';
import ConfirmDialog from '../../common/ConfirmDialog';
import './RoleList.css';

const RoleList = () => {
  const navigate = useNavigate();
  const { showError, showSuccess } = useNotification();
  const [roles, setRoles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [deleteId, setDeleteId] = useState(null);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });

  useEffect(() => {
    loadRoles();
  }, [pagination.page, search]);

  const loadRoles = async () => {
    try {
      setLoading(true);
      const response = await adminService.getRoles({
        page: pagination.page,
        limit: pagination.limit,
        search
      });
      
      setRoles(response.data.items || []);
      setPagination(prev => ({
        ...prev,
        total: response.data.pagination?.total || 0,
        pages: response.data.pagination?.pages || 1
      }));
    } catch (error) {
      showError('Failed to load roles');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    try {
      await adminService.deleteRole(deleteId);
      showSuccess('Role deleted successfully');
      setDeleteId(null);
      loadRoles();
    } catch (error) {
      showError(error.response?.data?.message || 'Failed to delete role');
    }
  };

  const columns = [
    { key: 'name', label: 'Role Name' },
    { key: 'description', label: 'Description' },
    { key: 'userCount', label: 'Users', render: (row) => row.userCount || 0 },
    { 
      key: 'actions', 
      label: 'Actions',
      render: (row) => (
        <div className="action-buttons">
          <button className="btn-small btn-primary" onClick={() => navigate(`/admin/roles/${row.id}`)}>
            View
          </button>
          <button className="btn-small btn-secondary" onClick={() => navigate(`/admin/roles/${row.id}/edit`)}>
            Edit
          </button>
          <button className="btn-small btn-secondary" onClick={() => navigate(`/admin/roles/${row.id}/permissions`)}>
            Permissions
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
    <div className="role-list">
      <div className="list-filters">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search roles..."
        />
      </div>

      <Table
        data={roles}
        columns={columns}
        pagination={pagination}
        onPageChange={(page) => setPagination(prev => ({ ...prev, page }))}
      />

      <ConfirmDialog
        isOpen={!!deleteId}
        onClose={() => setDeleteId(null)}
        onConfirm={handleDelete}
        title="Delete Role"
        message="Are you sure you want to delete this role?"
        confirmText="Delete"
        cancelText="Cancel"
        type="danger"
      />
    </div>
  );
};

export default RoleList;

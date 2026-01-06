import React, { useState, useEffect } from 'react';
import { adminService } from '../../../services/adminService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import Table from '../../common/Table';
import ConfirmDialog from '../../common/ConfirmDialog';
import './DataBackup.css';

const DataBackup = () => {
  const { showSuccess, showError } = useNotification();
  const [backups, setBackups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [restoreId, setRestoreId] = useState(null);

  useEffect(() => {
    loadBackups();
  }, []);

  const loadBackups = async () => {
    try {
      setLoading(true);
      const response = await adminService.getBackups();
      setBackups(response.data || []);
    } catch (error) {
      showError('Failed to load backups');
    } finally {
      setLoading(false);
    }
  };

  const handleCreateBackup = async () => {
    setCreating(true);
    try {
      await adminService.createBackup();
      showSuccess('Backup created successfully');
      loadBackups();
    } catch (error) {
      showError('Failed to create backup');
    } finally {
      setCreating(false);
    }
  };

  const handleRestore = async () => {
    try {
      await adminService.restoreBackup(restoreId);
      showSuccess('Backup restored successfully');
      setRestoreId(null);
    } catch (error) {
      showError('Failed to restore backup');
    }
  };

  const columns = [
    { key: 'createdAt', label: 'Created At', render: (row) => new Date(row.createdAt).toLocaleString() },
    { key: 'size', label: 'Size', render: (row) => `${(row.size / 1024 / 1024).toFixed(2)} MB` },
    { key: 'type', label: 'Type' },
    { 
      key: 'actions', 
      label: 'Actions',
      render: (row) => (
        <button className="btn-small btn-primary" onClick={() => setRestoreId(row.id)}>
          Restore
        </button>
      )
    }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="data-backup">
      <div className="backup-header">
        <h2>Data Backup</h2>
        <button 
          className="btn btn-primary" 
          onClick={handleCreateBackup}
          disabled={creating}
        >
          {creating ? 'Creating...' : '+ Create Backup'}
        </button>
      </div>

      <Table data={backups} columns={columns} />

      <ConfirmDialog
        isOpen={!!restoreId}
        onClose={() => setRestoreId(null)}
        onConfirm={handleRestore}
        title="Restore Backup"
        message="Are you sure you want to restore this backup? This will replace all current data."
        confirmText="Restore"
        cancelText="Cancel"
        type="warning"
      />
    </div>
  );
};

export default DataBackup;

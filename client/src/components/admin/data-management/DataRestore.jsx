import React, { useState, useEffect } from 'react';
import { adminService } from '../../../services/adminService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import Table from '../../common/Table';
import ConfirmDialog from '../../common/ConfirmDialog';
import './DataRestore.css';

const DataRestore = () => {
  const { showSuccess, showError } = useNotification();
  const [backups, setBackups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [restoreId, setRestoreId] = useState(null);
  const [restoring, setRestoring] = useState(false);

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

  const handleRestore = async () => {
    setRestoring(true);
    try {
      await adminService.restoreBackup(restoreId);
      showSuccess('Backup restored successfully');
      setRestoreId(null);
    } catch (error) {
      showError('Failed to restore backup');
    } finally {
      setRestoring(false);
    }
  };

  const columns = [
    { key: 'createdAt', label: 'Created At', render: (row) => new Date(row.createdAt).toLocaleString() },
    { key: 'size', label: 'Size', render: (row) => `${(row.size / 1024 / 1024).toFixed(2)} MB` },
    { key: 'type', label: 'Type' },
    { key: 'description', label: 'Description' },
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
    <div className="data-restore">
      <h2>Data Restore</h2>
      <div className="restore-warning">
        <p><strong>Warning:</strong> Restoring a backup will replace all current data. Please ensure you have a current backup before proceeding.</p>
      </div>

      <Table data={backups} columns={columns} />

      <ConfirmDialog
        isOpen={!!restoreId}
        onClose={() => setRestoreId(null)}
        onConfirm={handleRestore}
        title="Restore Backup"
        message="Are you sure you want to restore this backup? This action cannot be undone and will replace all current data."
        confirmText={restoring ? 'Restoring...' : 'Restore'}
        cancelText="Cancel"
        type="warning"
      />
    </div>
  );
};

export default DataRestore;

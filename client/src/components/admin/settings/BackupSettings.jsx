import React, { useState, useEffect } from 'react';
import { adminService } from '../../../services/adminService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import './BackupSettings.css';

const BackupSettings = () => {
  const { showSuccess, showError } = useNotification();
  const [settings, setSettings] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadSettings();
  }, []);

  const loadSettings = async () => {
    try {
      setLoading(true);
      const response = await adminService.getBackupSettings();
      setSettings(response.data);
    } catch (error) {
      showError('Failed to load backup settings');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await adminService.updateBackupSettings(settings);
      showSuccess('Backup settings updated successfully');
    } catch (error) {
      showError('Failed to update backup settings');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!settings) return <div>Backup settings not available</div>;

  return (
    <div className="backup-settings">
      <h2>Backup Settings</h2>
      <form onSubmit={handleSubmit} className="settings-form">
        <div className="form-group">
          <label>
            <input
              type="checkbox"
              checked={settings.autoBackupEnabled || false}
              onChange={(e) => handleChange('autoBackupEnabled', e.target.checked)}
            />
            Enable Automatic Backups
          </label>
        </div>

        <div className="form-group">
          <label>Backup Frequency (minutes)</label>
          <input
            type="number"
            value={settings.backupFrequency || 30}
            onChange={(e) => handleChange('backupFrequency', parseInt(e.target.value))}
            min="1"
          />
        </div>

        <div className="form-group">
          <label>Backup Retention (days)</label>
          <input
            type="number"
            value={settings.retentionDays || 30}
            onChange={(e) => handleChange('retentionDays', parseInt(e.target.value))}
            min="1"
          />
        </div>

        <div className="form-group">
          <label>Backup Location</label>
          <input
            type="text"
            value={settings.backupLocation || ''}
            onChange={(e) => handleChange('backupLocation', e.target.value)}
            placeholder="/path/to/backup"
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving...' : 'Save Settings'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default BackupSettings;

import React, { useState, useEffect } from 'react';
import { adminService } from '../../../services/adminService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import './SystemSettings.css';

const SystemSettings = () => {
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
      const response = await adminService.getSystemSettings();
      setSettings(response.data);
    } catch (error) {
      showError('Failed to load system settings');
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
      await adminService.updateSystemSettings(settings);
      showSuccess('System settings updated successfully');
    } catch (error) {
      showError('Failed to update system settings');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!settings) return <div>Settings not available</div>;

  return (
    <div className="system-settings">
      <h2>System Settings</h2>
      <form onSubmit={handleSubmit} className="settings-form">
        <div className="settings-section">
          <h3>General</h3>
          <div className="form-group">
            <label>System Name</label>
            <input
              type="text"
              value={settings.systemName || ''}
              onChange={(e) => handleChange('systemName', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Timezone</label>
            <select
              value={settings.timezone || ''}
              onChange={(e) => handleChange('timezone', e.target.value)}
            >
              <option value="Africa/Lagos">Africa/Lagos (WAT)</option>
              <option value="UTC">UTC</option>
            </select>
          </div>
          <div className="form-group">
            <label>Language</label>
            <select
              value={settings.language || ''}
              onChange={(e) => handleChange('language', e.target.value)}
            >
              <option value="en">English</option>
            </select>
          </div>
        </div>

        <div className="settings-section">
          <h3>Session</h3>
          <div className="form-group">
            <label>Session Timeout (minutes)</label>
            <input
              type="number"
              value={settings.sessionTimeout || 30}
              onChange={(e) => handleChange('sessionTimeout', parseInt(e.target.value))}
            />
          </div>
          <div className="form-group">
            <label>Max Login Attempts</label>
            <input
              type="number"
              value={settings.maxLoginAttempts || 5}
              onChange={(e) => handleChange('maxLoginAttempts', parseInt(e.target.value))}
            />
          </div>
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

export default SystemSettings;

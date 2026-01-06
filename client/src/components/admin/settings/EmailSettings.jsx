import React, { useState, useEffect } from 'react';
import { adminService } from '../../../services/adminService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import './EmailSettings.css';

const EmailSettings = () => {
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
      const response = await adminService.getEmailSettings();
      setSettings(response.data);
    } catch (error) {
      showError('Failed to load email settings');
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
      await adminService.updateEmailSettings(settings);
      showSuccess('Email settings updated successfully');
    } catch (error) {
      showError('Failed to update email settings');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!settings) return <div>Email settings not available</div>;

  return (
    <div className="email-settings">
      <h2>Email Settings</h2>
      <form onSubmit={handleSubmit} className="settings-form">
        <div className="form-group">
          <label>SMTP Host</label>
          <input
            type="text"
            value={settings.smtpHost || ''}
            onChange={(e) => handleChange('smtpHost', e.target.value)}
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>SMTP Port</label>
            <input
              type="number"
              value={settings.smtpPort || 587}
              onChange={(e) => handleChange('smtpPort', parseInt(e.target.value))}
            />
          </div>
          <div className="form-group">
            <label>Security</label>
            <select
              value={settings.security || 'tls'}
              onChange={(e) => handleChange('security', e.target.value)}
            >
              <option value="none">None</option>
              <option value="tls">TLS</option>
              <option value="ssl">SSL</option>
            </select>
          </div>
        </div>

        <div className="form-group">
          <label>Username</label>
          <input
            type="text"
            value={settings.username || ''}
            onChange={(e) => handleChange('username', e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Password</label>
          <input
            type="password"
            value={settings.password || ''}
            onChange={(e) => handleChange('password', e.target.value)}
            placeholder="Leave blank to keep current password"
          />
        </div>

        <div className="form-group">
          <label>From Email</label>
          <input
            type="email"
            value={settings.fromEmail || ''}
            onChange={(e) => handleChange('fromEmail', e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>From Name</label>
          <input
            type="text"
            value={settings.fromName || ''}
            onChange={(e) => handleChange('fromName', e.target.value)}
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

export default EmailSettings;

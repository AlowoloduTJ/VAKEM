import React, { useState, useEffect } from 'react';
import { adminService } from '../../../services/adminService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import './SecuritySettings.css';

const SecuritySettings = () => {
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
      const response = await adminService.getSecuritySettings();
      setSettings(response.data);
    } catch (error) {
      showError('Failed to load security settings');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleToggle = (key) => {
    setSettings(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await adminService.updateSecuritySettings(settings);
      showSuccess('Security settings updated successfully');
    } catch (error) {
      showError('Failed to update security settings');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!settings) return <div>Security settings not available</div>;

  return (
    <div className="security-settings">
      <h2>Security Settings</h2>
      <form onSubmit={handleSubmit} className="settings-form">
        <div className="settings-section">
          <h3>Password Policy</h3>
          <div className="form-group">
            <label>Minimum Password Length</label>
            <input
              type="number"
              value={settings.minPasswordLength || 8}
              onChange={(e) => handleChange('minPasswordLength', parseInt(e.target.value))}
              min="6"
            />
          </div>
          <div className="form-group">
            <label>
              <input
                type="checkbox"
                checked={settings.requireUppercase || false}
                onChange={() => handleToggle('requireUppercase')}
              />
              Require Uppercase Letters
            </label>
          </div>
          <div className="form-group">
            <label>
              <input
                type="checkbox"
                checked={settings.requireNumbers || false}
                onChange={() => handleToggle('requireNumbers')}
              />
              Require Numbers
            </label>
          </div>
          <div className="form-group">
            <label>
              <input
                type="checkbox"
                checked={settings.requireSpecialChars || false}
                onChange={() => handleToggle('requireSpecialChars')}
              />
              Require Special Characters
            </label>
          </div>
        </div>

        <div className="settings-section">
          <h3>Session Security</h3>
          <div className="form-group">
            <label>
              <input
                type="checkbox"
                checked={settings.enforceHTTPS || false}
                onChange={() => handleToggle('enforceHTTPS')}
              />
              Enforce HTTPS
            </label>
          </div>
          <div className="form-group">
            <label>
              <input
                type="checkbox"
                checked={settings.twoFactorEnabled || false}
                onChange={() => handleToggle('twoFactorEnabled')}
              />
              Enable Two-Factor Authentication
            </label>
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

export default SecuritySettings;

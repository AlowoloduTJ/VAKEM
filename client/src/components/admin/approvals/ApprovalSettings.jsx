import React, { useState, useEffect } from 'react';
import { adminService } from '../../../services/adminService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import './ApprovalSettings.css';

const ApprovalSettings = () => {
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
      const response = await adminService.getApprovalSettings();
      setSettings(response.data);
    } catch (error) {
      showError('Failed to load approval settings');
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
      await adminService.updateApprovalSettings(settings);
      showSuccess('Approval settings updated successfully');
    } catch (error) {
      showError('Failed to update approval settings');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!settings) return <div>Approval settings not available</div>;

  return (
    <div className="approval-settings">
      <h2>Approval Settings</h2>
      <form onSubmit={handleSubmit} className="settings-form">
        <div className="form-group">
          <label>
            <input
              type="checkbox"
              checked={settings.autoApproveEnabled || false}
              onChange={() => handleToggle('autoApproveEnabled')}
            />
            Enable Auto-Approval for Low Amounts
          </label>
        </div>

        <div className="form-group">
          <label>Auto-Approve Threshold</label>
          <input
            type="number"
            value={settings.autoApproveThreshold || 0}
            onChange={(e) => handleChange('autoApproveThreshold', parseFloat(e.target.value))}
            step="0.01"
          />
        </div>

        <div className="form-group">
          <label>Default Approval Timeout (hours)</label>
          <input
            type="number"
            value={settings.approvalTimeout || 24}
            onChange={(e) => handleChange('approvalTimeout', parseInt(e.target.value))}
            min="1"
          />
        </div>

        <div className="form-group">
          <label>
            <input
              type="checkbox"
              checked={settings.notifyOnPending || false}
              onChange={() => handleToggle('notifyOnPending')}
            />
            Notify Approvers on Pending Requests
          </label>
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

export default ApprovalSettings;

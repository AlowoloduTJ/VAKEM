import React, { useState, useEffect } from 'react';
import { adminService } from '../../../services/adminService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import './CompanyProfile.css';

const CompanyProfile = () => {
  const { showSuccess, showError } = useNotification();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      setLoading(true);
      const response = await adminService.getCompanyProfile();
      setProfile(response.data);
    } catch (error) {
      showError('Failed to load company profile');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (key, value) => {
    setProfile(prev => ({ ...prev, [key]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      await adminService.updateCompanyProfile(profile);
      showSuccess('Company profile updated successfully');
    } catch (error) {
      showError('Failed to update company profile');
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!profile) return <div>Company profile not available</div>;

  return (
    <div className="company-profile">
      <h2>Company Profile</h2>
      <form onSubmit={handleSubmit} className="profile-form">
        <div className="form-row">
          <div className="form-group">
            <label>Company Name</label>
            <input
              type="text"
              value={profile.name || ''}
              onChange={(e) => handleChange('name', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Registration Number</label>
            <input
              type="text"
              value={profile.registrationNumber || ''}
              onChange={(e) => handleChange('registrationNumber', e.target.value)}
            />
          </div>
        </div>

        <div className="form-group">
          <label>Address</label>
          <textarea
            value={profile.address || ''}
            onChange={(e) => handleChange('address', e.target.value)}
            rows="3"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Phone</label>
            <input
              type="text"
              value={profile.phone || ''}
              onChange={(e) => handleChange('phone', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={profile.email || ''}
              onChange={(e) => handleChange('email', e.target.value)}
            />
          </div>
        </div>

        <div className="form-row">
          <div className="form-group">
            <label>Website</label>
            <input
              type="url"
              value={profile.website || ''}
              onChange={(e) => handleChange('website', e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Tax ID</label>
            <input
              type="text"
              value={profile.taxId || ''}
              onChange={(e) => handleChange('taxId', e.target.value)}
            />
          </div>
        </div>

        <div className="form-actions">
          <button type="submit" className="btn btn-primary" disabled={saving}>
            {saving ? 'Saving...' : 'Save Profile'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CompanyProfile;

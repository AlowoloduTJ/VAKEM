import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { adminService } from '../../../services/adminService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import './UserPermissions.css';

const UserPermissions = () => {
  const { id } = useParams();
  const { showSuccess, showError } = useNotification();
  const [permissions, setPermissions] = useState([]);
  const [userPermissions, setUserPermissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadPermissions();
  }, [id]);

  const loadPermissions = async () => {
    try {
      setLoading(true);
      const [allPermsResponse, userPermsResponse] = await Promise.all([
        adminService.getRolePermissions(id), // Get all available permissions
        adminService.getUserPermissions(id)
      ]);
      
      setPermissions(allPermsResponse.data || []);
      setUserPermissions(userPermsResponse.data || []);
    } catch (error) {
      showError('Failed to load permissions');
    } finally {
      setLoading(false);
    }
  };

  const handleToggle = async (permissionId) => {
    const isGranted = userPermissions.some(p => p.id === permissionId);
    const newUserPermissions = isGranted
      ? userPermissions.filter(p => p.id !== permissionId)
      : [...userPermissions, permissions.find(p => p.id === permissionId)].filter(Boolean);

    setSaving(true);
    try {
      await adminService.updateUserPermissions(id, {
        permissionIds: newUserPermissions.map(p => p.id)
      });
      setUserPermissions(newUserPermissions);
      showSuccess('Permissions updated successfully');
    } catch (error) {
      showError('Failed to update permissions');
    } finally {
      setSaving(false);
    }
  };

  const groupedPermissions = permissions.reduce((acc, perm) => {
    const category = perm.category || 'Other';
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(perm);
    return acc;
  }, {});

  if (loading) return <LoadingSpinner />;

  return (
    <div className="user-permissions">
      <h2>User Permissions</h2>
      
      {Object.entries(groupedPermissions).map(([category, perms]) => (
        <div key={category} className="permission-category">
          <h3>{category}</h3>
          <div className="permissions-list">
            {perms.map((permission) => {
              const isGranted = userPermissions.some(p => p.id === permission.id);
              return (
                <div key={permission.id} className="permission-item">
                  <label>
                    <input
                      type="checkbox"
                      checked={isGranted}
                      onChange={() => handleToggle(permission.id)}
                      disabled={saving}
                    />
                    <span>{permission.name}</span>
                  </label>
                  <span className="permission-description">{permission.description}</span>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

export default UserPermissions;

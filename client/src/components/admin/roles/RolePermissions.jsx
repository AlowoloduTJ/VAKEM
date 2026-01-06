import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { adminService } from '../../../services/adminService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import './RolePermissions.css';

const RolePermissions = () => {
  const { id } = useParams();
  const { showSuccess, showError } = useNotification();
  const [allPermissions, setAllPermissions] = useState([]);
  const [rolePermissions, setRolePermissions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    loadPermissions();
  }, [id]);

  const loadPermissions = async () => {
    try {
      setLoading(true);
      const response = await adminService.getRolePermissions(id);
      setAllPermissions(response.data.allPermissions || []);
      setRolePermissions(response.data.rolePermissions || []);
    } catch (error) {
      showError('Failed to load permissions');
    } finally {
      setLoading(false);
    }
  };

  const handleToggle = async (permissionId) => {
    const isGranted = rolePermissions.some(p => p.id === permissionId);
    const newRolePermissions = isGranted
      ? rolePermissions.filter(p => p.id !== permissionId)
      : [...rolePermissions, allPermissions.find(p => p.id === permissionId)].filter(Boolean);

    setSaving(true);
    try {
      await adminService.updateRolePermissions(id, {
        permissionIds: newRolePermissions.map(p => p.id)
      });
      setRolePermissions(newRolePermissions);
      showSuccess('Permissions updated successfully');
    } catch (error) {
      showError('Failed to update permissions');
    } finally {
      setSaving(false);
    }
  };

  const groupedPermissions = allPermissions.reduce((acc, perm) => {
    const category = perm.category || 'Other';
    if (!acc[category]) {
      acc[category] = [];
    }
    acc[category].push(perm);
    return acc;
  }, {});

  if (loading) return <LoadingSpinner />;

  return (
    <div className="role-permissions">
      <h2>Role Permissions</h2>
      
      {Object.entries(groupedPermissions).map(([category, perms]) => (
        <div key={category} className="permission-category">
          <h3>{category}</h3>
          <div className="permissions-list">
            {perms.map((permission) => {
              const isGranted = rolePermissions.some(p => p.id === permission.id);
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

export default RolePermissions;

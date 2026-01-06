import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import RoleList from './RoleList';
import './RoleManagement.css';

const RoleManagement = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('list');

  return (
    <div className="role-management">
      <div className="management-header">
        <h2>Role Management</h2>
        <button className="btn btn-primary" onClick={() => navigate('/admin/roles/add')}>
          + Add Role
        </button>
      </div>

      <div className="management-tabs">
        <button 
          className={`tab-btn ${activeTab === 'list' ? 'active' : ''}`}
          onClick={() => setActiveTab('list')}
        >
          Roles
        </button>
      </div>

      <div className="management-content">
        {activeTab === 'list' && <RoleList />}
      </div>
    </div>
  );
};

export default RoleManagement;

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import UserList from './UserList';
import './UserManagement.css';

const UserManagement = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('list');

  return (
    <div className="user-management">
      <div className="management-header">
        <h2>User Management</h2>
        <button className="btn btn-primary" onClick={() => navigate('/admin/users/add')}>
          + Add User
        </button>
      </div>

      <div className="management-tabs">
        <button 
          className={`tab-btn ${activeTab === 'list' ? 'active' : ''}`}
          onClick={() => setActiveTab('list')}
        >
          Users
        </button>
      </div>

      <div className="management-content">
        {activeTab === 'list' && <UserList />}
      </div>
    </div>
  );
};

export default UserManagement;

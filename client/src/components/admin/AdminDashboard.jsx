import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { adminService } from '../../services/adminService';
import { useNotification } from '../../context/NotificationContext';
import StatsCard from '../dashboard/StatsCard';
import LoadingSpinner from '../common/LoadingSpinner';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const { showError } = useNotification();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const mockStats = {
        totalUsers: 45,
        activeUsers: 38,
        pendingApprovals: 8,
        systemHealth: 98
      };
      setStats(mockStats);
    } catch (error) {
      showError('Failed to load admin statistics');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  const statCards = [
    { title: 'Total Users', value: stats?.totalUsers || 0, icon: '👥', color: '#3498db' },
    { title: 'Active Users', value: stats?.activeUsers || 0, icon: '✓', color: '#2ecc71' },
    { title: 'Pending Approvals', value: stats?.pendingApprovals || 0, icon: '⏳', color: '#f39c12' },
    { title: 'System Health', value: `${stats?.systemHealth || 0}%`, icon: '💚', color: '#9b59b6' }
  ];

  const quickActions = [
    { label: 'User Management', path: '/admin/users', icon: '👥' },
    { label: 'Role Management', path: '/admin/roles', icon: '🔐' },
    { label: 'System Settings', path: '/admin/settings', icon: '⚙️' },
    { label: 'Pending Approvals', path: '/admin/approvals/pending', icon: '⏳' }
  ];

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>
      
      <div className="stats-grid">
        {statCards.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>

      <div className="quick-actions">
        <h2>Quick Actions</h2>
        <div className="actions-grid">
          {quickActions.map((action, index) => (
            <Link key={index} to={action.path} className="action-card">
              <span className="action-icon">{action.icon}</span>
              <span className="action-label">{action.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

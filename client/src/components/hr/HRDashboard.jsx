import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { hrService } from '../../../services/hrService';
import { useNotification } from '../../../context/NotificationContext';
import StatsCard from '../dashboard/StatsCard';
import LoadingSpinner from '../common/LoadingSpinner';
import './HRDashboard.css';

const HRDashboard = () => {
  const { showError } = useNotification();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const mockStats = {
        totalEmployees: 150,
        activeEmployees: 145,
        onLeave: 5,
        pendingLeaveRequests: 8
      };
      setStats(mockStats);
    } catch (error) {
      showError('Failed to load HR statistics');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  const statCards = [
    { title: 'Total Employees', value: stats?.totalEmployees || 0, icon: '👥', color: '#3498db' },
    { title: 'Active Employees', value: stats?.activeEmployees || 0, icon: '✓', color: '#2ecc71' },
    { title: 'On Leave', value: stats?.onLeave || 0, icon: '🏖️', color: '#f39c12' },
    { title: 'Pending Leave Requests', value: stats?.pendingLeaveRequests || 0, icon: '⏳', color: '#9b59b6' }
  ];

  const quickActions = [
    { label: 'All Employees', path: '/hr/employees', icon: '👥' },
    { label: 'Attendance', path: '/hr/attendance', icon: '📅' },
    { label: 'Leave Requests', path: '/hr/leave', icon: '🏖️' },
    { label: 'Payroll', path: '/hr/payroll', icon: '💰' }
  ];

  return (
    <div className="hr-dashboard">
      <h1>HR Dashboard</h1>
      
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

export default HRDashboard;

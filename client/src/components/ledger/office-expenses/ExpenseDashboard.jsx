import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ledgerService } from '../../../services/ledgerService';
import { useNotification } from '../../../context/NotificationContext';
import StatsCard from '../../dashboard/StatsCard';
import LoadingSpinner from '../../common/LoadingSpinner';
import './ExpenseDashboard.css';

const ExpenseDashboard = () => {
  const { showError } = useNotification();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const mockStats = {
        totalExpenses: 850000,
        pendingApproval: 125000,
        approvedThisMonth: 450000,
        rejectedThisMonth: 25000
      };
      setStats(mockStats);
    } catch (error) {
      showError('Failed to load expense statistics');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  const statCards = [
    { title: 'Total Expenses', value: `₦${(stats?.totalExpenses || 0).toLocaleString()}`, icon: '💰', color: '#3498db' },
    { title: 'Pending Approval', value: `₦${(stats?.pendingApproval || 0).toLocaleString()}`, icon: '⏳', color: '#f39c12' },
    { title: 'Approved This Month', value: `₦${(stats?.approvedThisMonth || 0).toLocaleString()}`, icon: '✓', color: '#2ecc71' },
    { title: 'Rejected This Month', value: `₦${(stats?.rejectedThisMonth || 0).toLocaleString()}`, icon: '❌', color: '#e74c3c' }
  ];

  const quickActions = [
    { label: 'All Expenses', path: '/ledger/expenses', icon: '📋' },
    { label: 'Add Expense', path: '/ledger/expenses/add', icon: '➕' },
    { label: 'Pending Approval', path: '/ledger/expenses/pending', icon: '⏳' },
    { label: 'Reports', path: '/ledger/expenses/reports', icon: '📈' }
  ];

  return (
    <div className="expense-dashboard">
      <h1>Expense Dashboard</h1>
      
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

export default ExpenseDashboard;

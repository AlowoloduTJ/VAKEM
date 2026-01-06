import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ledgerService } from '../../../services/ledgerService';
import { useNotification } from '../../../context/NotificationContext';
import StatsCard from '../../dashboard/StatsCard';
import LoadingSpinner from '../../common/LoadingSpinner';
import './DivisionLedgerDashboard.css';

const DivisionLedgerDashboard = () => {
  const { showError } = useNotification();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const mockStats = {
        totalDivisions: 8,
        activeDivisions: 7,
        totalBudget: 5000000,
        totalExpenses: 3200000
      };
      setStats(mockStats);
    } catch (error) {
      showError('Failed to load division statistics');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  const statCards = [
    { title: 'Total Divisions', value: stats?.totalDivisions || 0, icon: '🏢', color: '#3498db' },
    { title: 'Active Divisions', value: stats?.activeDivisions || 0, icon: '✓', color: '#2ecc71' },
    { title: 'Total Budget', value: `₦${(stats?.totalBudget || 0).toLocaleString()}`, icon: '💰', color: '#9b59b6' },
    { title: 'Total Expenses', value: `₦${(stats?.totalExpenses || 0).toLocaleString()}`, icon: '📊', color: '#f39c12' }
  ];

  const quickActions = [
    { label: 'All Divisions', path: '/ledger/divisions', icon: '📋' },
    { label: 'Add Division', path: '/ledger/divisions/add', icon: '➕' },
    { label: 'Budgets', path: '/ledger/divisions/budgets', icon: '💰' },
    { label: 'Reports', path: '/ledger/divisions/reports', icon: '📈' }
  ];

  return (
    <div className="division-ledger-dashboard">
      <h1>Division Ledger Dashboard</h1>
      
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

export default DivisionLedgerDashboard;

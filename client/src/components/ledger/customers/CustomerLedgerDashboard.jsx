import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ledgerService } from '../../../services/ledgerService';
import { useNotification } from '../../../context/NotificationContext';
import StatsCard from '../../dashboard/StatsCard';
import LoadingSpinner from '../../common/LoadingSpinner';
import './CustomerLedgerDashboard.css';

const CustomerLedgerDashboard = () => {
  const { showError } = useNotification();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const mockStats = {
        totalCustomers: 120,
        activeCustomers: 98,
        totalReceivables: 2500000,
        overdueAmount: 450000
      };
      setStats(mockStats);
    } catch (error) {
      showError('Failed to load customer statistics');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  const statCards = [
    { title: 'Total Customers', value: stats?.totalCustomers || 0, icon: '👥', color: '#3498db' },
    { title: 'Active Customers', value: stats?.activeCustomers || 0, icon: '✓', color: '#2ecc71' },
    { title: 'Total Receivables', value: `₦${(stats?.totalReceivables || 0).toLocaleString()}`, icon: '💰', color: '#9b59b6' },
    { title: 'Overdue Amount', value: `₦${(stats?.overdueAmount || 0).toLocaleString()}`, icon: '⚠️', color: '#e74c3c' }
  ];

  const quickActions = [
    { label: 'All Customers', path: '/ledger/customers', icon: '📋' },
    { label: 'Add Customer', path: '/ledger/customers/add', icon: '➕' },
    { label: 'Customer Orders', path: '/ledger/customers/orders', icon: '🛒' },
    { label: 'Aging Report', path: '/ledger/customers/aging', icon: '📈' }
  ];

  return (
    <div className="customer-ledger-dashboard">
      <h1>Customer Ledger Dashboard</h1>
      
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

export default CustomerLedgerDashboard;

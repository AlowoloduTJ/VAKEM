import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ledgerService } from '../../../services/ledgerService';
import { useNotification } from '../../../context/NotificationContext';
import StatsCard from '../../dashboard/StatsCard';
import LoadingSpinner from '../../common/LoadingSpinner';
import './ClientLedgerDashboard.css';

const ClientLedgerDashboard = () => {
  const { showError } = useNotification();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      // Mock data - replace with actual API call
      const mockStats = {
        totalClients: 45,
        activeClients: 38,
        totalReceivables: 1250000,
        overdueAmount: 250000
      };
      setStats(mockStats);
    } catch (error) {
      showError('Failed to load client statistics');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  const statCards = [
    { title: 'Total Clients', value: stats?.totalClients || 0, icon: '👥', color: '#3498db' },
    { title: 'Active Clients', value: stats?.activeClients || 0, icon: '✓', color: '#2ecc71' },
    { title: 'Total Receivables', value: `₦${(stats?.totalReceivables || 0).toLocaleString()}`, icon: '💰', color: '#9b59b6' },
    { title: 'Overdue Amount', value: `₦${(stats?.overdueAmount || 0).toLocaleString()}`, icon: '⚠️', color: '#e74c3c' }
  ];

  const quickActions = [
    { label: 'All Clients', path: '/ledger/clients', icon: '📋' },
    { label: 'Add Client', path: '/ledger/clients/add', icon: '➕' },
    { label: 'Client Statements', path: '/ledger/clients/statements', icon: '📊' },
    { label: 'Aging Report', path: '/ledger/clients/aging', icon: '📈' }
  ];

  return (
    <div className="client-ledger-dashboard">
      <h1>Client Ledger Dashboard</h1>
      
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

export default ClientLedgerDashboard;

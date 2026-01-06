import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ledgerService } from '../../../services/ledgerService';
import { useNotification } from '../../../context/NotificationContext';
import StatsCard from '../../dashboard/StatsCard';
import LoadingSpinner from '../../common/LoadingSpinner';
import './ReimbursementDashboard.css';

const ReimbursementDashboard = () => {
  const { showError } = useNotification();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const mockStats = {
        totalRequests: 45,
        pendingApproval: 12,
        pendingRetirement: 8,
        totalAmount: 1250000
      };
      setStats(mockStats);
    } catch (error) {
      showError('Failed to load reimbursement statistics');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  const statCards = [
    { title: 'Total Requests', value: stats?.totalRequests || 0, icon: '📋', color: '#3498db' },
    { title: 'Pending Approval', value: stats?.pendingApproval || 0, icon: '⏳', color: '#f39c12' },
    { title: 'Pending Retirement', value: stats?.pendingRetirement || 0, icon: '📄', color: '#9b59b6' },
    { title: 'Total Amount', value: `₦${(stats?.totalAmount || 0).toLocaleString()}`, icon: '💰', color: '#2ecc71' }
  ];

  const quickActions = [
    { label: 'All Reimbursements', path: '/ledger/reimbursements', icon: '📋' },
    { label: 'New Request', path: '/ledger/reimbursements/new', icon: '➕' },
    { label: 'Pending Approval', path: '/ledger/reimbursements/pending', icon: '⏳' },
    { label: 'Pending Retirements', path: '/ledger/reimbursements/retirements/pending', icon: '📄' }
  ];

  return (
    <div className="reimbursement-dashboard">
      <h1>Reimbursement Dashboard</h1>
      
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

export default ReimbursementDashboard;

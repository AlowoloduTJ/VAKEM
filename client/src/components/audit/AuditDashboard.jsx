import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { auditService } from '../../services/auditService';
import { useNotification } from '../../context/NotificationContext';
import StatsCard from '../dashboard/StatsCard';
import LoadingSpinner from '../common/LoadingSpinner';
import './AuditDashboard.css';

const AuditDashboard = () => {
  const { showError } = useNotification();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const mockStats = {
        totalAuditTrails: 12500,
        todayTrails: 245,
        pendingReviews: 12,
        complianceScore: 95
      };
      setStats(mockStats);
    } catch (error) {
      showError('Failed to load audit statistics');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  const statCards = [
    { title: 'Total Audit Trails', value: (stats?.totalAuditTrails || 0).toLocaleString(), icon: '📋', color: '#3498db' },
    { title: 'Today\'s Trails', value: stats?.todayTrails || 0, icon: '📊', color: '#2ecc71' },
    { title: 'Pending Reviews', value: stats?.pendingReviews || 0, icon: '⏳', color: '#f39c12' },
    { title: 'Compliance Score', value: `${stats?.complianceScore || 0}%`, icon: '✓', color: '#9b59b6' }
  ];

  const quickActions = [
    { label: 'Audit Trails', path: '/audit/trails', icon: '📋' },
    { label: 'Reports', path: '/audit/reports', icon: '📊' },
    { label: 'Pending Reviews', path: '/audit/reviews/pending', icon: '⏳' },
    { label: 'Compliance', path: '/audit/compliance', icon: '✓' }
  ];

  return (
    <div className="audit-dashboard">
      <h1>Audit Dashboard</h1>
      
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

export default AuditDashboard;

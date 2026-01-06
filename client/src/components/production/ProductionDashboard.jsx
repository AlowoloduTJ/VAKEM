import React from 'react';
import { Link } from 'react-router-dom';
import StatsCard from '../dashboard/StatsCard';
import './ProductionDashboard.css';

const ProductionDashboard = () => {
  const stats = [
    { title: 'Active Orders', value: '12', icon: '🏭', color: '#3498db' },
    { title: 'In Progress', value: '8', icon: '⚙️', color: '#2ecc71' },
    { title: 'Pending Requisitions', value: '5', icon: '⏳', color: '#f39c12' },
    { title: 'Completed Today', value: '3', icon: '✓', color: '#9b59b6' }
  ];

  const quickActions = [
    { label: 'Production Orders', path: '/production/orders', icon: '📋' },
    { label: 'Material Requisitions', path: '/production/requisitions', icon: '📝' },
    { label: 'Work in Progress', path: '/production/wip', icon: '⚙️' },
    { label: 'Finished Goods', path: '/production/finished', icon: '✅' }
  ];

  return (
    <div className="production-dashboard">
      <h1>Production Dashboard</h1>
      
      <div className="stats-grid">
        {stats.map((stat, index) => (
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

export default ProductionDashboard;

import React from 'react';
import { Link } from 'react-router-dom';
import StatsCard from '../dashboard/StatsCard';
import './WarehouseDashboard.css';

const WarehouseDashboard = () => {
  const stats = [
    { title: 'Total Items', value: '1,234', icon: '📦', color: '#3498db' },
    { title: 'Low Stock Items', value: '23', icon: '⚠️', color: '#f39c12' },
    { title: 'Out of Stock', value: '5', icon: '❌', color: '#e74c3c' },
    { title: 'Total Suppliers', value: '45', icon: '🏢', color: '#9b59b6' }
  ];

  const quickActions = [
    { label: 'View Inventory', path: '/warehouse/inventory', icon: '📦' },
    { label: 'Bulk Purchases', path: '/warehouse/bulk-purchases', icon: '🛒' },
    { label: 'Stock Transfers', path: '/warehouse/transfers', icon: '🚚' },
    { label: 'Suppliers', path: '/warehouse/suppliers', icon: '🏢' }
  ];

  return (
    <div className="warehouse-dashboard">
      <h1>Warehouse Dashboard</h1>
      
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

export default WarehouseDashboard;

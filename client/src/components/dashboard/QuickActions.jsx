import React from 'react';
import { Link } from 'react-router-dom';
import './QuickActions.css';

const QuickActions = () => {
  const actions = [
    { icon: '➕', label: 'Add Inventory', path: '/warehouse/inventory/add', color: '#3498db' },
    { icon: '🛒', label: 'New Purchase', path: '/warehouse/purchases/add', color: '#2ecc71' },
    { icon: '🏭', label: 'Production Order', path: '/production/orders/add', color: '#9b59b6' },
    { icon: '👤', label: 'Add Employee', path: '/hr/employees/add', color: '#e67e22' },
    { icon: '📋', label: 'New Leave Request', path: '/hr/leaves/add', color: '#1abc9c' },
    { icon: '💰', label: 'Process Payroll', path: '/hr/payrolls/process', color: '#f39c12' }
  ];

  return (
    <div className="quick-actions">
      <h3>Quick Actions</h3>
      <div className="actions-grid">
        {actions.map((action, index) => (
          <Link
            key={index}
            to={action.path}
            className="action-card"
            style={{ borderTopColor: action.color }}
          >
            <span className="action-icon">{action.icon}</span>
            <span className="action-label">{action.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default QuickActions;

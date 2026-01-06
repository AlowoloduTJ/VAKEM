import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Sidebar.css';

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    { path: '/', label: 'Dashboard', icon: '📊' },
    { path: '/warehouse', label: 'Warehouse', icon: '📦' },
    { path: '/production', label: 'Production', icon: '🏭' },
    { path: '/ledger', label: 'Ledger', icon: '💰' },
    { path: '/hr', label: 'HR', icon: '👥' },
    { path: '/audit', label: 'Audit', icon: '🔍' },
    { path: '/admin', label: 'Admin', icon: '⚙️' },
    { path: '/reports', label: 'Reports', icon: '📈' }
  ];

  return (
    <aside className="sidebar">
      <nav className="sidebar-nav">
        {menuItems.map(item => (
          <Link
            key={item.path}
            to={item.path}
            className={`sidebar-item ${location.pathname === item.path ? 'active' : ''}`}
          >
            <span className="sidebar-icon">{item.icon}</span>
            <span className="sidebar-label">{item.label}</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;

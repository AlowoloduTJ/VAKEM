import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { path: '/', label: 'Dashboard', icon: '📊' },
    { path: '/warehouse', label: 'Warehouse', icon: '📦' },
    { path: '/production', label: 'Production', icon: '🏭' },
    { path: '/ledger', label: 'Ledger', icon: '💰' },
    { path: '/hr', label: 'HR', icon: '👥' },
    { path: '/audit', label: 'Audit', icon: '🔍' },
    { path: '/admin', label: 'Admin', icon: '⚙️' }
  ];

  return (
    <nav className="navbar">
      <div className="navbar-brand">
        <Link to="/">VAKEM LOGISTICS</Link>
      </div>
      
      <button 
        className="navbar-toggle"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Toggle navigation"
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      <div className={`navbar-menu ${isOpen ? 'active' : ''}`}>
        {menuItems.map(item => (
          <Link
            key={item.path}
            to={item.path}
            className={`navbar-item ${location.pathname === item.path ? 'active' : ''}`}
            onClick={() => setIsOpen(false)}
          >
            <span className="navbar-icon">{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        ))}
        
        <div className="navbar-user">
          <span className="user-name">{user?.firstName} {user?.lastName}</span>
          <button onClick={logout} className="logout-btn">Logout</button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

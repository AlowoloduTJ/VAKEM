import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Header.css';

const Header = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate('/login');
  };

  return (
    <header className="header">
      <div className="header-left">
        <h1>VAKEM LOGISTICS</h1>
      </div>
      <div className="header-right">
        <span className="user-name">{user?.firstName} {user?.lastName}</span>
        <button onClick={handleLogout} className="btn-logout">Logout</button>
      </div>
    </header>
  );
};

export default Header;

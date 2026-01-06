import React from 'react';
import StatsCard from './StatsCard';
import RecentActivities from './RecentActivities';
import QuickActions from './QuickActions';
import NotificationsPanel from './NotificationsPanel';
import SystemHealth from './SystemHealth';
import './DashboardHome.css';

const DashboardHome = () => {
  const stats = [
    { title: 'Total Inventory', value: '1,234', icon: '📦', color: '#3498db' },
    { title: 'Active Orders', value: '56', icon: '📋', color: '#2ecc71' },
    { title: 'Pending Requisitions', value: '12', icon: '⏳', color: '#f39c12' },
    { title: 'Total Clients', value: '89', icon: '👥', color: '#9b59b6' }
  ];

  return (
    <div className="dashboard-home">
      <div className="dashboard-header">
        <h1>Welcome to VAKEM Logistics</h1>
        <p className="dashboard-subtitle">Your comprehensive enterprise management dashboard</p>
      </div>
      <div className="stats-grid">
        {stats.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>
      
      <div className="dashboard-content">
        <div className="dashboard-left">
          <QuickActions />
          <RecentActivities />
        </div>
        <div className="dashboard-right">
          <NotificationsPanel />
          <SystemHealth />
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;

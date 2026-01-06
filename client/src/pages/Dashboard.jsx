import React from 'react';
import DashboardHome from '../components/dashboard/DashboardHome';
import Header from '../components/common/Header';
import Sidebar from '../components/common/Sidebar';
import './Dashboard.css';

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <Header />
      <div className="dashboard-content">
        <Sidebar />
        <main className="dashboard-main">
          <DashboardHome />
        </main>
      </div>
    </div>
  );
};

export default Dashboard;

import React from 'react';
import Header from '../components/common/Header';
import Sidebar from '../components/common/Sidebar';

const Reports = () => {
  return (
    <div className="dashboard-container">
      <Header />
      <div className="dashboard-content">
        <Sidebar />
        <main className="dashboard-main">
          <h1>Reports</h1>
          <p>Reports coming soon...</p>
        </main>
      </div>
    </div>
  );
};

export default Reports;

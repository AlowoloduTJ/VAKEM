import React from 'react';
import Header from '../components/common/Header';
import Sidebar from '../components/common/Sidebar';

const HR = () => {
  return (
    <div className="dashboard-container">
      <Header />
      <div className="dashboard-content">
        <Sidebar />
        <main className="dashboard-main">
          <h1>HR Management</h1>
          <p>HR management features coming soon...</p>
        </main>
      </div>
    </div>
  );
};

export default HR;

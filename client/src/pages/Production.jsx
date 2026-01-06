import React from 'react';
import Header from '../components/common/Header';
import Sidebar from '../components/common/Sidebar';

const Production = () => {
  return (
    <div className="dashboard-container">
      <Header />
      <div className="dashboard-content">
        <Sidebar />
        <main className="dashboard-main">
          <h1>Production Management</h1>
          <p>Production management features coming soon...</p>
        </main>
      </div>
    </div>
  );
};

export default Production;

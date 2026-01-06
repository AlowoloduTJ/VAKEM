import React from 'react';
import Header from '../components/common/Header';
import Sidebar from '../components/common/Sidebar';

const Ledger = () => {
  return (
    <div className="dashboard-container">
      <Header />
      <div className="dashboard-content">
        <Sidebar />
        <main className="dashboard-main">
          <h1>Ledger Management</h1>
          <p>Ledger management features coming soon...</p>
        </main>
      </div>
    </div>
  );
};

export default Ledger;

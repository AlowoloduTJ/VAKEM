import React from 'react';
import Header from '../components/common/Header';
import Sidebar from '../components/common/Sidebar';

const Settings = () => {
  return (
    <div className="dashboard-container">
      <Header />
      <div className="dashboard-content">
        <Sidebar />
        <main className="dashboard-main">
          <h1>Settings</h1>
          <p>Settings management coming soon...</p>
        </main>
      </div>
    </div>
  );
};

export default Settings;

import React from 'react';
import Header from '../components/common/Header';
import Sidebar from '../components/common/Sidebar';

const Profile = () => {
  return (
    <div className="dashboard-container">
      <Header />
      <div className="dashboard-content">
        <Sidebar />
        <main className="dashboard-main">
          <h1>User Profile</h1>
          <p>Profile management coming soon...</p>
        </main>
      </div>
    </div>
  );
};

export default Profile;

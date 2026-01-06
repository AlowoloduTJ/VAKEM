import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from '../components/common/Header';
import Sidebar from '../components/common/Sidebar';
import WarehouseDashboard from '../components/warehouse/WarehouseDashboard';
import InventoryList from '../components/warehouse/InventoryList';

const Warehouse = () => {
  return (
    <div className="dashboard-container">
      <Header />
      <div className="dashboard-content">
        <Sidebar />
        <main className="dashboard-main">
          <Routes>
            <Route path="/" element={<WarehouseDashboard />} />
            <Route path="/inventory" element={<InventoryList />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default Warehouse;

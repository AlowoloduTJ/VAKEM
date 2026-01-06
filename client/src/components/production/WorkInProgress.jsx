import React, { useState, useEffect } from 'react';
import { productionService } from '../../services/productionService';
import { useNotification } from '../../context/NotificationContext';
import LoadingSpinner from '../common/LoadingSpinner';
import Table from '../common/Table';
import './WorkInProgress.css';

const WorkInProgress = () => {
  const { showError } = useNotification();
  const [wip, setWip] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadWIP();
  }, []);

  const loadWIP = async () => {
    try {
      setLoading(true);
      // Mock data - replace with actual API call
      const mockWIP = [
        { id: '1', orderNumber: 'PO-001', productName: 'Product A', quantity: 100, progress: 65, status: 'in_progress' },
        { id: '2', orderNumber: 'PO-002', productName: 'Product B', quantity: 50, progress: 30, status: 'in_progress' }
      ];
      setWIP(mockWIP);
    } catch (error) {
      showError('Failed to load work in progress');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: 'orderNumber', label: 'Order #' },
    { key: 'productName', label: 'Product' },
    { key: 'quantity', label: 'Quantity' },
    { 
      key: 'progress', 
      label: 'Progress',
      render: (row) => (
        <div className="progress-container">
          <div className="progress-bar">
            <div 
              className="progress-fill" 
              style={{ width: `${row.progress}%` }}
            ></div>
          </div>
          <span className="progress-text">{row.progress}%</span>
        </div>
      )
    },
    { key: 'status', label: 'Status' }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="work-in-progress">
      <h2>Work In Progress</h2>
      <Table data={wip} columns={columns} />
    </div>
  );
};

export default WorkInProgress;

import React, { useState, useEffect } from 'react';
import { hrService } from '../../../services/hrService';
import { useNotification } from '../../../context/NotificationContext';
import StatsCard from '../../dashboard/StatsCard';
import LoadingSpinner from '../../common/LoadingSpinner';
import './PayrollDashboard.css';

const PayrollDashboard = () => {
  const { showError } = useNotification();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const mockStats = {
        totalPayroll: 5000000,
        processedThisMonth: 145,
        pendingProcessing: 5,
        totalDeductions: 500000
      };
      setStats(mockStats);
    } catch (error) {
      showError('Failed to load payroll statistics');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  const statCards = [
    { title: 'Total Payroll', value: `₦${(stats?.totalPayroll || 0).toLocaleString()}`, icon: '💰', color: '#3498db' },
    { title: 'Processed This Month', value: stats?.processedThisMonth || 0, icon: '✓', color: '#2ecc71' },
    { title: 'Pending Processing', value: stats?.pendingProcessing || 0, icon: '⏳', color: '#f39c12' },
    { title: 'Total Deductions', value: `₦${(stats?.totalDeductions || 0).toLocaleString()}`, icon: '📊', color: '#9b59b6' }
  ];

  return (
    <div className="payroll-dashboard">
      <h1>Payroll Dashboard</h1>
      <div className="stats-grid">
        {statCards.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>
    </div>
  );
};

export default PayrollDashboard;

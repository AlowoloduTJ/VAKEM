import React, { useState, useEffect } from 'react';
import { hrService } from '../../../services/hrService';
import { useNotification } from '../../../context/NotificationContext';
import StatsCard from '../../dashboard/StatsCard';
import LoadingSpinner from '../../common/LoadingSpinner';
import './AttendanceDashboard.css';

const AttendanceDashboard = () => {
  const { showError } = useNotification();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStats();
  }, []);

  const loadStats = async () => {
    try {
      const mockStats = {
        presentToday: 120,
        absentToday: 5,
        lateToday: 8,
        onLeaveToday: 7
      };
      setStats(mockStats);
    } catch (error) {
      showError('Failed to load attendance statistics');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  const statCards = [
    { title: 'Present Today', value: stats?.presentToday || 0, icon: '✓', color: '#2ecc71' },
    { title: 'Absent Today', value: stats?.absentToday || 0, icon: '❌', color: '#e74c3c' },
    { title: 'Late Today', value: stats?.lateToday || 0, icon: '⏰', color: '#f39c12' },
    { title: 'On Leave Today', value: stats?.onLeaveToday || 0, icon: '🏖️', color: '#9b59b6' }
  ];

  return (
    <div className="attendance-dashboard">
      <h1>Attendance Dashboard</h1>
      <div className="stats-grid">
        {statCards.map((stat, index) => (
          <StatsCard key={index} {...stat} />
        ))}
      </div>
    </div>
  );
};

export default AttendanceDashboard;

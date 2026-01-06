import React, { useState, useEffect } from 'react';
import { hrService } from '../../../services/hrService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import './LeaveCalendar.css';

const LeaveCalendar = () => {
  const { showError } = useNotification();
  const [leaves, setLeaves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  useEffect(() => {
    loadLeaves();
  }, [currentMonth, currentYear]);

  const loadLeaves = async () => {
    try {
      setLoading(true);
      const response = await hrService.getLeaves({
        month: currentMonth + 1,
        year: currentYear
      });
      setLeaves(response.data.items || []);
    } catch (error) {
      showError('Failed to load leave calendar');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="leave-calendar">
      <div className="calendar-header">
        <h2>Leave Calendar</h2>
        <div className="month-selector">
          <button onClick={() => setCurrentMonth(prev => prev > 0 ? prev - 1 : 11)}>←</button>
          <span>{new Date(currentYear, currentMonth).toLocaleString('default', { month: 'long', year: 'numeric' })}</span>
          <button onClick={() => setCurrentMonth(prev => prev < 11 ? prev + 1 : 0)}>→</button>
        </div>
      </div>
      <div className="calendar-content">
        <p>Calendar view of employee leaves</p>
      </div>
    </div>
  );
};

export default LeaveCalendar;

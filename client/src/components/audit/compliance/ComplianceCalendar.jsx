import React, { useState, useEffect } from 'react';
import { auditService } from '../../../services/auditService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import './ComplianceCalendar.css';

const ComplianceCalendar = () => {
  const { showError } = useNotification();
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentMonth, setCurrentMonth] = useState(new Date().getMonth());
  const [currentYear, setCurrentYear] = useState(new Date().getFullYear());

  useEffect(() => {
    loadEvents();
  }, [currentMonth, currentYear]);

  const loadEvents = async () => {
    try {
      setLoading(true);
      const response = await auditService.getComplianceCalendar({
        month: currentMonth + 1,
        year: currentYear
      });
      setEvents(response.data || []);
    } catch (error) {
      showError('Failed to load compliance calendar');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;

  return (
    <div className="compliance-calendar">
      <div className="calendar-header">
        <h2>Compliance Calendar</h2>
        <div className="month-selector">
          <button onClick={() => setCurrentMonth(prev => prev > 0 ? prev - 1 : 11)}>←</button>
          <span>{new Date(currentYear, currentMonth).toLocaleString('default', { month: 'long', year: 'numeric' })}</span>
          <button onClick={() => setCurrentMonth(prev => prev < 11 ? prev + 1 : 0)}>→</button>
        </div>
      </div>

      <div className="calendar-content">
        {events.length === 0 ? (
          <p className="no-events">No compliance events scheduled for this month</p>
        ) : (
          <div className="events-list">
            {events.map((event, index) => (
              <div key={index} className="event-item">
                <div className="event-date">
                  {new Date(event.date).toLocaleDateString()}
                </div>
                <div className="event-details">
                  <h4>{event.title}</h4>
                  <p>{event.description}</p>
                  <span className={`event-type type-${event.type}`}>{event.type}</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ComplianceCalendar;

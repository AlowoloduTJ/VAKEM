import React, { useState, useEffect } from 'react';
import { formatDistanceToNow } from 'date-fns';
import './RecentActivities.css';

const RecentActivities = ({ limit = 10 }) => {
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data - replace with actual API call
    const mockActivities = [
      { id: 1, type: 'inventory', action: 'Added new inventory item', user: 'John Doe', timestamp: new Date() },
      { id: 2, type: 'production', action: 'Completed production order', user: 'Jane Smith', timestamp: new Date(Date.now() - 3600000) },
      { id: 3, type: 'warehouse', action: 'Stock transfer completed', user: 'Bob Johnson', timestamp: new Date(Date.now() - 7200000) }
    ];
    
    setTimeout(() => {
      setActivities(mockActivities);
      setLoading(false);
    }, 500);
  }, []);

  const getActivityIcon = (type) => {
    const icons = {
      inventory: '📦',
      production: '🏭',
      warehouse: '📋',
      hr: '👥',
      ledger: '💰'
    };
    return icons[type] || '📌';
  };

  if (loading) {
    return <div className="recent-activities loading">Loading activities...</div>;
  }

  return (
    <div className="recent-activities">
      <h3>Recent Activities</h3>
      {activities.length === 0 ? (
        <p className="no-activities">No recent activities</p>
      ) : (
        <ul className="activities-list">
          {activities.map(activity => (
            <li key={activity.id} className="activity-item">
              <span className="activity-icon">{getActivityIcon(activity.type)}</span>
              <div className="activity-content">
                <p className="activity-action">{activity.action}</p>
                <p className="activity-meta">
                  {activity.user} • {formatDistanceToNow(activity.timestamp, { addSuffix: true })}
                </p>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default RecentActivities;

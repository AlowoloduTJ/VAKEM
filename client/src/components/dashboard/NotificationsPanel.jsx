import React, { useState, useEffect } from 'react';
import './NotificationsPanel.css';

const NotificationsPanel = () => {
  const [notifications, setNotifications] = useState([]);
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    // Mock data - replace with actual API call
    const mockNotifications = [
      { id: 1, type: 'warning', message: 'Low stock alert: Item ABC123', timestamp: new Date(), read: false },
      { id: 2, type: 'info', message: 'New production order created', timestamp: new Date(Date.now() - 3600000), read: false },
      { id: 3, type: 'success', message: 'Payroll processed successfully', timestamp: new Date(Date.now() - 7200000), read: true }
    ];
    
    setNotifications(mockNotifications);
    setUnreadCount(mockNotifications.filter(n => !n.read).length);
  }, []);

  const markAsRead = (id) => {
    setNotifications(notifications.map(n => 
      n.id === id ? { ...n, read: true } : n
    ));
    setUnreadCount(prev => Math.max(0, prev - 1));
  };

  const markAllAsRead = () => {
    setNotifications(notifications.map(n => ({ ...n, read: true })));
    setUnreadCount(0);
  };

  const getNotificationIcon = (type) => {
    const icons = {
      success: '✓',
      error: '✕',
      warning: '⚠',
      info: 'ℹ'
    };
    return icons[type] || '•';
  };

  return (
    <div className="notifications-panel">
      <div className="notifications-header">
        <h3>Notifications</h3>
        {unreadCount > 0 && (
          <>
            <span className="unread-badge">{unreadCount}</span>
            <button className="mark-all-read" onClick={markAllAsRead}>
              Mark all as read
            </button>
          </>
        )}
      </div>
      
      {notifications.length === 0 ? (
        <p className="no-notifications">No notifications</p>
      ) : (
        <ul className="notifications-list">
          {notifications.map(notification => (
            <li
              key={notification.id}
              className={`notification-item ${notification.read ? 'read' : 'unread'}`}
              onClick={() => markAsRead(notification.id)}
            >
              <span className={`notification-icon notification-${notification.type}`}>
                {getNotificationIcon(notification.type)}
              </span>
              <div className="notification-content">
                <p className="notification-message">{notification.message}</p>
                <span className="notification-time">
                  {new Date(notification.timestamp).toLocaleString()}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default NotificationsPanel;

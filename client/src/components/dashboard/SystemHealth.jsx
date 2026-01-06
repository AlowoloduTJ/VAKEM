import React, { useState, useEffect } from 'react';
import './SystemHealth.css';

const SystemHealth = () => {
  const [health, setHealth] = useState({
    status: 'healthy',
    database: 'connected',
    api: 'operational',
    diskSpace: 75,
    memory: 60
  });

  useEffect(() => {
    // Mock data - replace with actual API call
    // This would fetch system health from backend
    const interval = setInterval(() => {
      setHealth(prev => ({
        ...prev,
        diskSpace: Math.random() * 20 + 70,
        memory: Math.random() * 20 + 55
      }));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status) => {
    const colors = {
      healthy: '#2ecc71',
      warning: '#f39c12',
      critical: '#e74c3c'
    };
    return colors[status] || colors.healthy;
  };

  const getStatusIcon = (status) => {
    const icons = {
      healthy: '✓',
      warning: '⚠',
      critical: '✕'
    };
    return icons[status] || icons.healthy;
  };

  return (
    <div className="system-health">
      <h3>System Health</h3>
      <div className="health-status">
        <div className="status-indicator" style={{ color: getStatusColor(health.status) }}>
          <span className="status-icon">{getStatusIcon(health.status)}</span>
          <span className="status-text">{health.status.toUpperCase()}</span>
        </div>
      </div>

      <div className="health-metrics">
        <div className="metric">
          <div className="metric-header">
            <span>Database</span>
            <span className={`metric-status ${health.database === 'connected' ? 'good' : 'bad'}`}>
              {health.database}
            </span>
          </div>
        </div>

        <div className="metric">
          <div className="metric-header">
            <span>API</span>
            <span className={`metric-status ${health.api === 'operational' ? 'good' : 'bad'}`}>
              {health.api}
            </span>
          </div>
        </div>

        <div className="metric">
          <div className="metric-header">
            <span>Disk Space</span>
            <span>{health.diskSpace.toFixed(1)}%</span>
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill"
              style={{ 
                width: `${health.diskSpace}%`,
                backgroundColor: health.diskSpace > 80 ? '#e74c3c' : health.diskSpace > 60 ? '#f39c12' : '#2ecc71'
              }}
            ></div>
          </div>
        </div>

        <div className="metric">
          <div className="metric-header">
            <span>Memory</span>
            <span>{health.memory.toFixed(1)}%</span>
          </div>
          <div className="progress-bar">
            <div 
              className="progress-fill"
              style={{ 
                width: `${health.memory}%`,
                backgroundColor: health.memory > 80 ? '#e74c3c' : health.memory > 60 ? '#f39c12' : '#2ecc71'
              }}
            ></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SystemHealth;

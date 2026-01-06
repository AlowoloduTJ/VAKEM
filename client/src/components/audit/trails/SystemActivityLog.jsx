import React, { useState, useEffect } from 'react';
import { auditService } from '../../../services/auditService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import Table from '../../common/Table';
import DatePicker from '../../common/DatePicker';
import './SystemActivityLog.css';

const SystemActivityLog = () => {
  const { showError } = useNotification();
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });

  useEffect(() => {
    loadActivities();
  }, [pagination.page, startDate, endDate]);

  const loadActivities = async () => {
    try {
      setLoading(true);
      const response = await auditService.getSystemActivityLog({
        page: pagination.page,
        limit: pagination.limit,
        startDate: startDate || undefined,
        endDate: endDate || undefined
      });
      
      setActivities(response.data.items || []);
      setPagination(prev => ({
        ...prev,
        total: response.data.pagination?.total || 0,
        pages: response.data.pagination?.pages || 1
      }));
    } catch (error) {
      showError('Failed to load system activity log');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: 'timestamp', label: 'Date/Time', render: (row) => new Date(row.timestamp).toLocaleString() },
    { key: 'event', label: 'Event' },
    { key: 'description', label: 'Description' },
    { key: 'severity', label: 'Severity', render: (row) => (
      <span className={`severity-badge severity-${row.severity}`}>{row.severity}</span>
    )},
    { key: 'source', label: 'Source' }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="system-activity-log">
      <div className="log-header">
        <h2>System Activity Log</h2>
        <div className="date-filters">
          <DatePicker
            label="Start Date"
            value={startDate}
            onChange={setStartDate}
          />
          <DatePicker
            label="End Date"
            value={endDate}
            onChange={setEndDate}
            min={startDate}
          />
        </div>
      </div>

      <Table
        data={activities}
        columns={columns}
        pagination={pagination}
        onPageChange={(page) => setPagination(prev => ({ ...prev, page }))}
      />
    </div>
  );
};

export default SystemActivityLog;

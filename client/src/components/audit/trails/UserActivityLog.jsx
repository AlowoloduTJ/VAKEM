import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { auditService } from '../../../services/auditService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import Table from '../../common/Table';
import DatePicker from '../../common/DatePicker';
import './UserActivityLog.css';

const UserActivityLog = () => {
  const { userId } = useParams();
  const { showError } = useNotification();
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });

  useEffect(() => {
    loadActivities();
  }, [userId, pagination.page, startDate, endDate]);

  const loadActivities = async () => {
    try {
      setLoading(true);
      const response = await auditService.getUserActivityLog(userId, {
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
      showError('Failed to load user activity log');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: 'timestamp', label: 'Date/Time', render: (row) => new Date(row.timestamp).toLocaleString() },
    { key: 'action', label: 'Action' },
    { key: 'entity', label: 'Entity' },
    { key: 'entityId', label: 'Entity ID' },
    { key: 'ipAddress', label: 'IP Address' }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="user-activity-log">
      <div className="log-header">
        <h2>User Activity Log</h2>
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

export default UserActivityLog;

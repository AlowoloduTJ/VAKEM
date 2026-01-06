import React, { useState, useEffect } from 'react';
import { auditService } from '../../../services/auditService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import Table from '../../common/Table';
import DatePicker from '../../common/DatePicker';
import './LoginHistory.css';

const LoginHistory = () => {
  const { showError } = useNotification();
  const [logins, setLogins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });

  useEffect(() => {
    loadLoginHistory();
  }, [pagination.page, startDate, endDate]);

  const loadLoginHistory = async () => {
    try {
      setLoading(true);
      const response = await auditService.getLoginHistory({
        page: pagination.page,
        limit: pagination.limit,
        startDate: startDate || undefined,
        endDate: endDate || undefined
      });
      
      setLogins(response.data.items || []);
      setPagination(prev => ({
        ...prev,
        total: response.data.pagination?.total || 0,
        pages: response.data.pagination?.pages || 1
      }));
    } catch (error) {
      showError('Failed to load login history');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: 'timestamp', label: 'Date/Time', render: (row) => new Date(row.timestamp).toLocaleString() },
    { key: 'username', label: 'Username' },
    { key: 'ipAddress', label: 'IP Address' },
    { key: 'userAgent', label: 'User Agent' },
    { key: 'status', label: 'Status', render: (row) => (
      <span className={`status-badge status-${row.status}`}>{row.status}</span>
    )},
    { key: 'failureReason', label: 'Failure Reason', render: (row) => row.failureReason || '-' }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="login-history">
      <div className="history-header">
        <h2>Login History</h2>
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
        data={logins}
        columns={columns}
        pagination={pagination}
        onPageChange={(page) => setPagination(prev => ({ ...prev, page }))}
      />
    </div>
  );
};

export default LoginHistory;

import React, { useState, useEffect } from 'react';
import { auditService } from '../../../services/auditService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import Table from '../../common/Table';
import DatePicker from '../../common/DatePicker';
import PrintButton from '../../common/PrintButton';
import './AnomalyDetection.css';

const AnomalyDetection = () => {
  const { showError } = useNotification();
  const [anomalies, setAnomalies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });

  useEffect(() => {
    loadAnomalies();
  }, [pagination.page, startDate, endDate]);

  const loadAnomalies = async () => {
    try {
      setLoading(true);
      const response = await auditService.getAnomalyDetection({
        page: pagination.page,
        limit: pagination.limit,
        startDate: startDate || undefined,
        endDate: endDate || undefined
      });
      
      setAnomalies(response.data.items || []);
      setPagination(prev => ({
        ...prev,
        total: response.data.pagination?.total || 0,
        pages: response.data.pagination?.pages || 1
      }));
    } catch (error) {
      showError('Failed to load anomaly detection');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: 'timestamp', label: 'Date/Time', render: (row) => new Date(row.timestamp).toLocaleString() },
    { key: 'anomalyType', label: 'Anomaly Type' },
    { key: 'description', label: 'Description' },
    { key: 'severity', label: 'Severity', render: (row) => (
      <span className={`severity-badge severity-${row.severity}`}>{row.severity}</span>
    )},
    { key: 'user', label: 'User' },
    { key: 'status', label: 'Status', render: (row) => (
      <span className={`status-badge status-${row.status}`}>{row.status}</span>
    )}
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="anomaly-detection">
      <div className="detection-header">
        <h2>Anomaly Detection</h2>
        <div className="header-actions">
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
          <PrintButton />
        </div>
      </div>

      <Table
        data={anomalies}
        columns={columns}
        pagination={pagination}
        onPageChange={(page) => setPagination(prev => ({ ...prev, page }))}
      />
    </div>
  );
};

export default AnomalyDetection;

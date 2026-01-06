import React, { useState, useEffect } from 'react';
import { auditService } from '../../../services/auditService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import Table from '../../common/Table';
import DatePicker from '../../common/DatePicker';
import PrintButton from '../../common/PrintButton';
import './ExceptionReport.css';

const ExceptionReport = () => {
  const { showError } = useNotification();
  const [exceptions, setExceptions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });

  useEffect(() => {
    loadExceptions();
  }, [pagination.page, startDate, endDate]);

  const loadExceptions = async () => {
    try {
      setLoading(true);
      const response = await auditService.getExceptionReport({
        page: pagination.page,
        limit: pagination.limit,
        startDate: startDate || undefined,
        endDate: endDate || undefined
      });
      
      setExceptions(response.data.items || []);
      setPagination(prev => ({
        ...prev,
        total: response.data.pagination?.total || 0,
        pages: response.data.pagination?.pages || 1
      }));
    } catch (error) {
      showError('Failed to load exception report');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: 'timestamp', label: 'Date/Time', render: (row) => new Date(row.timestamp).toLocaleString() },
    { key: 'exceptionType', label: 'Type' },
    { key: 'message', label: 'Message' },
    { key: 'severity', label: 'Severity', render: (row) => (
      <span className={`severity-badge severity-${row.severity}`}>{row.severity}</span>
    )},
    { key: 'source', label: 'Source' },
    { key: 'resolved', label: 'Status', render: (row) => row.resolved ? 'Resolved' : 'Pending' }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="exception-report">
      <div className="report-header">
        <h2>Exception Report</h2>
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
        data={exceptions}
        columns={columns}
        pagination={pagination}
        onPageChange={(page) => setPagination(prev => ({ ...prev, page }))}
      />
    </div>
  );
};

export default ExceptionReport;

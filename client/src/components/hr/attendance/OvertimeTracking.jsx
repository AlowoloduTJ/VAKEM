import React, { useState, useEffect } from 'react';
import { hrService } from '../../../services/hrService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import Table from '../../common/Table';
import DatePicker from '../../common/DatePicker';
import './OvertimeTracking.css';

const OvertimeTracking = () => {
  const { showError } = useNotification();
  const [overtime, setOvertime] = useState([]);
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });

  useEffect(() => {
    loadOvertime();
  }, [pagination.page, startDate, endDate]);

  const loadOvertime = async () => {
    try {
      setLoading(true);
      // Mock data - replace with actual API call
      const mockOvertime = [
        { id: 1, employeeName: 'John Doe', date: new Date(), hours: 2, rate: 1500 }
      ];
      setOvertime(mockOvertime);
      setPagination(prev => ({ ...prev, total: mockOvertime.length }));
    } catch (error) {
      showError('Failed to load overtime records');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: 'employeeName', label: 'Employee' },
    { key: 'date', label: 'Date', render: (row) => new Date(row.date).toLocaleDateString() },
    { key: 'hours', label: 'Hours' },
    { 
      key: 'rate', 
      label: 'Rate',
      render: (row) => `₦${parseFloat(row.rate || 0).toLocaleString()}`
    },
    { 
      key: 'amount', 
      label: 'Amount',
      render: (row) => `₦${parseFloat((row.hours || 0) * (row.rate || 0)).toLocaleString()}`
    }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="overtime-tracking">
      <div className="tracking-header">
        <h2>Overtime Tracking</h2>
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
        data={overtime}
        columns={columns}
        pagination={pagination}
        onPageChange={(page) => setPagination(prev => ({ ...prev, page }))}
      />
    </div>
  );
};

export default OvertimeTracking;

import React, { useState, useEffect } from 'react';
import { hrService } from '../../../services/hrService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import Table from '../../common/Table';
import DatePicker from '../../common/DatePicker';
import './AttendanceLog.css';

const AttendanceLog = () => {
  const { showError } = useNotification();
  const [attendances, setAttendances] = useState([]);
  const [loading, setLoading] = useState(true);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });

  useEffect(() => {
    loadAttendances();
  }, [pagination.page, date]);

  const loadAttendances = async () => {
    try {
      setLoading(true);
      const response = await hrService.getAttendances({
        page: pagination.page,
        limit: pagination.limit,
        date
      });
      
      setAttendances(response.data.items || []);
      setPagination(prev => ({
        ...prev,
        total: response.data.pagination?.total || 0,
        pages: response.data.pagination?.pages || 1
      }));
    } catch (error) {
      showError('Failed to load attendance log');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: 'employeeName', label: 'Employee' },
    { key: 'checkIn', label: 'Check In', render: (row) => row.checkIn ? new Date(row.checkIn).toLocaleTimeString() : '-' },
    { key: 'checkOut', label: 'Check Out', render: (row) => row.checkOut ? new Date(row.checkOut).toLocaleTimeString() : '-' },
    { key: 'status', label: 'Status' }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="attendance-log">
      <div className="log-header">
        <h2>Attendance Log</h2>
        <DatePicker
          label="Date"
          value={date}
          onChange={setDate}
        />
      </div>

      <Table
        data={attendances}
        columns={columns}
        pagination={pagination}
        onPageChange={(page) => setPagination(prev => ({ ...prev, page }))}
      />
    </div>
  );
};

export default AttendanceLog;

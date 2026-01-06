import React, { useState, useEffect } from 'react';
import { hrService } from '../../../services/hrService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import DatePicker from '../../common/DatePicker';
import PrintButton from '../../common/PrintButton';
import './AttendanceReport.css';

const AttendanceReport = () => {
  const { showError } = useNotification();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState(new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    loadReport();
  }, [startDate, endDate]);

  const loadReport = async () => {
    try {
      setLoading(true);
      const response = await hrService.getAttendanceReport({
        startDate,
        endDate
      });
      setReport(response.data);
    } catch (error) {
      showError('Failed to load attendance report');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!report) return <div>Report not available</div>;

  return (
    <div className="attendance-report">
      <div className="report-header">
        <h2>Attendance Report</h2>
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

      <div className="report-content">
        <div className="report-summary">
          <div className="summary-item">
            <label>Total Days</label>
            <span>{report.totalDays || 0}</span>
          </div>
          <div className="summary-item">
            <label>Present Days</label>
            <span>{report.presentDays || 0}</span>
          </div>
          <div className="summary-item">
            <label>Absent Days</label>
            <span>{report.absentDays || 0}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttendanceReport;

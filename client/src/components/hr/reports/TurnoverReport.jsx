import React, { useState, useEffect } from 'react';
import { hrService } from '../../../services/hrService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import DatePicker from '../../common/DatePicker';
import PrintButton from '../../common/PrintButton';
import './TurnoverReport.css';

const TurnoverReport = () => {
  const { showError } = useNotification();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState(new Date(Date.now() - 365 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    loadReport();
  }, [startDate, endDate]);

  const loadReport = async () => {
    try {
      setLoading(true);
      const response = await hrService.getTurnoverReport({ startDate, endDate });
      setReport(response.data);
    } catch (error) {
      showError('Failed to load turnover report');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!report) return <div>Report not available</div>;

  return (
    <div className="turnover-report">
      <div className="report-header">
        <h2>Turnover Report</h2>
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
            <label>Total Hires</label>
            <span>{report.totalHires || 0}</span>
          </div>
          <div className="summary-item">
            <label>Total Terminations</label>
            <span>{report.totalTerminations || 0}</span>
          </div>
          <div className="summary-item">
            <label>Turnover Rate</label>
            <span>{(report.turnoverRate || 0).toFixed(2)}%</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TurnoverReport;

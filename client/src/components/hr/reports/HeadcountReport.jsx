import React, { useState, useEffect } from 'react';
import { hrService } from '../../../services/hrService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import DatePicker from '../../common/DatePicker';
import PrintButton from '../../common/PrintButton';
import './HeadcountReport.css';

const HeadcountReport = () => {
  const { showError } = useNotification();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [asOfDate, setAsOfDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    loadReport();
  }, [asOfDate]);

  const loadReport = async () => {
    try {
      setLoading(true);
      const response = await hrService.getHeadcountReport({ asOfDate });
      setReport(response.data);
    } catch (error) {
      showError('Failed to load headcount report');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!report) return <div>Report not available</div>;

  return (
    <div className="headcount-report">
      <div className="report-header">
        <h2>Headcount Report</h2>
        <div className="header-actions">
          <DatePicker
            label="As Of Date"
            value={asOfDate}
            onChange={setAsOfDate}
          />
          <PrintButton />
        </div>
      </div>

      <div className="report-content">
        <div className="report-summary">
          <div className="summary-item">
            <label>Total Employees</label>
            <span>{report.totalEmployees || 0}</span>
          </div>
          <div className="summary-item">
            <label>By Department</label>
            <div className="department-breakdown">
              {report.byDepartment?.map((dept, index) => (
                <div key={index} className="dept-item">
                  <span>{dept.name}</span>
                  <span>{dept.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeadcountReport;

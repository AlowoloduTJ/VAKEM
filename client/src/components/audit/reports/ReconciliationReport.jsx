import React, { useState, useEffect } from 'react';
import { auditService } from '../../../services/auditService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import DatePicker from '../../common/DatePicker';
import PrintButton from '../../common/PrintButton';
import './ReconciliationReport.css';

const ReconciliationReport = () => {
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
      const response = await auditService.getReconciliationReport({ startDate, endDate });
      setReport(response.data);
    } catch (error) {
      showError('Failed to load reconciliation report');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!report) return <div>Report not available</div>;

  return (
    <div className="reconciliation-report">
      <div className="report-header">
        <h2>Reconciliation Report</h2>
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
            <label>Total Records</label>
            <span>{report.totalRecords || 0}</span>
          </div>
          <div className="summary-item">
            <label>Matched</label>
            <span className="matched">{report.matched || 0}</span>
          </div>
          <div className="summary-item">
            <label>Unmatched</label>
            <span className="unmatched">{report.unmatched || 0}</span>
          </div>
          <div className="summary-item">
            <label>Match Rate</label>
            <span>{report.matchRate || 0}%</span>
          </div>
        </div>

        {report.discrepancies && report.discrepancies.length > 0 && (
          <div className="discrepancies-section">
            <h3>Discrepancies</h3>
            <table className="report-table">
              <thead>
                <tr>
                  <th>Record ID</th>
                  <th>Type</th>
                  <th>Expected</th>
                  <th>Actual</th>
                  <th>Difference</th>
                </tr>
              </thead>
              <tbody>
                {report.discrepancies.map((item, index) => (
                  <tr key={index}>
                    <td>{item.recordId}</td>
                    <td>{item.type}</td>
                    <td>{item.expected}</td>
                    <td>{item.actual}</td>
                    <td className={item.difference > 0 ? 'positive' : 'negative'}>{item.difference}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReconciliationReport;

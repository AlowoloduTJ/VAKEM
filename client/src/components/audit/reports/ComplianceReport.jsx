import React, { useState, useEffect } from 'react';
import { auditService } from '../../../services/auditService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import DatePicker from '../../common/DatePicker';
import PrintButton from '../../common/PrintButton';
import './ComplianceReport.css';

const ComplianceReport = () => {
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
      const response = await auditService.getComplianceReport({ startDate, endDate });
      setReport(response.data);
    } catch (error) {
      showError('Failed to load compliance report');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!report) return <div>Report not available</div>;

  return (
    <div className="compliance-report">
      <div className="report-header">
        <h2>Compliance Report</h2>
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
          <div className="summary-card">
            <h3>Overall Compliance Score</h3>
            <p className="score">{report.overallScore || 0}%</p>
          </div>
          <div className="summary-card">
            <h3>Compliant Items</h3>
            <p>{report.compliantItems || 0} / {report.totalItems || 0}</p>
          </div>
          <div className="summary-card">
            <h3>Non-Compliant Items</h3>
            <p className="non-compliant">{report.nonCompliantItems || 0}</p>
          </div>
        </div>

        {report.categories && report.categories.length > 0 && (
          <div className="categories-section">
            <h3>Compliance by Category</h3>
            <table className="report-table">
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Compliant</th>
                  <th>Non-Compliant</th>
                  <th>Score</th>
                </tr>
              </thead>
              <tbody>
                {report.categories.map((category, index) => (
                  <tr key={index}>
                    <td>{category.name}</td>
                    <td>{category.compliant}</td>
                    <td>{category.nonCompliant}</td>
                    <td>{category.score}%</td>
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

export default ComplianceReport;

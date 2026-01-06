import React, { useState, useEffect } from 'react';
import { ledgerService } from '../../../services/ledgerService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import DatePicker from '../../common/DatePicker';
import PrintButton from '../../common/PrintButton';
import './ReimbursementReports.css';

const ReimbursementReports = () => {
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
      const response = await ledgerService.getReimbursements({
        startDate,
        endDate
      });
      const reimbursements = response.data.items || [];
      
      const total = reimbursements.reduce((sum, r) => sum + (parseFloat(r.amount) || 0), 0);
      const byStatus = reimbursements.reduce((acc, r) => {
        const status = r.status || 'other';
        acc[status] = (acc[status] || 0) + 1;
        return acc;
      }, {});

      setReport({
        total,
        count: reimbursements.length,
        byStatus: Object.entries(byStatus).map(([status, count]) => ({ status, count }))
      });
    } catch (error) {
      showError('Failed to load report');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!report) return <div>Report not available</div>;

  return (
    <div className="reimbursement-reports">
      <div className="report-header">
        <h2>Reimbursement Reports</h2>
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
            <h3>Total Amount</h3>
            <p>₦{parseFloat(report.total || 0).toLocaleString()}</p>
          </div>
          <div className="summary-card">
            <h3>Total Requests</h3>
            <p>{report.count || 0}</p>
          </div>
        </div>

        {report.byStatus && report.byStatus.length > 0 && (
          <div className="status-breakdown">
            <h3>Requests by Status</h3>
            <table className="report-table">
              <thead>
                <tr>
                  <th>Status</th>
                  <th>Count</th>
                </tr>
              </thead>
              <tbody>
                {report.byStatus.map((item, index) => (
                  <tr key={index}>
                    <td>{item.status}</td>
                    <td>{item.count}</td>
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

export default ReimbursementReports;

import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { ledgerService } from '../../../services/ledgerService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import DatePicker from '../../common/DatePicker';
import PrintButton from '../../common/PrintButton';
import './DivisionReports.css';

const DivisionReports = () => {
  const { id } = useParams();
  const { showError } = useNotification();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState(new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    loadReport();
  }, [id, startDate, endDate]);

  const loadReport = async () => {
    try {
      setLoading(true);
      // Mock report data - replace with actual API call
      const mockReport = {
        totalExpenses: 150000,
        budgetAllocated: 200000,
        remaining: 50000,
        expensesByCategory: [
          { category: 'Office Supplies', amount: 50000 },
          { category: 'Utilities', amount: 40000 },
          { category: 'Travel', amount: 30000 },
          { category: 'Other', amount: 30000 }
        ]
      };
      setReport(mockReport);
    } catch (error) {
      showError('Failed to load report');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!report) return <div>Report not available</div>;

  return (
    <div className="division-reports">
      <div className="report-header">
        <h2>Division Reports</h2>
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
            <h3>Total Expenses</h3>
            <p>₦{parseFloat(report.totalExpenses || 0).toLocaleString()}</p>
          </div>
          <div className="summary-card">
            <h3>Budget Allocated</h3>
            <p>₦{parseFloat(report.budgetAllocated || 0).toLocaleString()}</p>
          </div>
          <div className="summary-card highlight">
            <h3>Remaining</h3>
            <p>₦{parseFloat(report.remaining || 0).toLocaleString()}</p>
          </div>
        </div>

        {report.expensesByCategory && report.expensesByCategory.length > 0 && (
          <div className="category-breakdown">
            <h3>Expenses by Category</h3>
            <table className="report-table">
              <thead>
                <tr>
                  <th>Category</th>
                  <th>Amount</th>
                  <th>Percentage</th>
                </tr>
              </thead>
              <tbody>
                {report.expensesByCategory.map((item, index) => {
                  const percentage = ((item.amount / report.totalExpenses) * 100).toFixed(1);
                  return (
                    <tr key={index}>
                      <td>{item.category}</td>
                      <td>₦{parseFloat(item.amount).toLocaleString()}</td>
                      <td>{percentage}%</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default DivisionReports;

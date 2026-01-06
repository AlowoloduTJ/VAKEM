import React, { useState, useEffect } from 'react';
import { ledgerService } from '../../../services/ledgerService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import DatePicker from '../../common/DatePicker';
import PrintButton from '../../common/PrintButton';
import './ExpenseReports.css';

const ExpenseReports = () => {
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
      const response = await ledgerService.getExpenses({
        startDate,
        endDate
      });
      const expenses = response.data.items || [];
      
      const total = expenses.reduce((sum, exp) => sum + (parseFloat(exp.amount) || 0), 0);
      const byCategory = expenses.reduce((acc, exp) => {
        const cat = exp.category || 'Other';
        acc[cat] = (acc[cat] || 0) + (parseFloat(exp.amount) || 0);
        return acc;
      }, {});

      setReport({
        total,
        byCategory: Object.entries(byCategory).map(([name, amount]) => ({ name, amount }))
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
    <div className="expense-reports">
      <div className="report-header">
        <h2>Expense Reports</h2>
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
            <p>₦{parseFloat(report.total || 0).toLocaleString()}</p>
          </div>
        </div>

        {report.byCategory && report.byCategory.length > 0 && (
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
                {report.byCategory.map((item, index) => {
                  const percentage = report.total > 0 
                    ? ((item.amount / report.total) * 100).toFixed(1)
                    : 0;
                  return (
                    <tr key={index}>
                      <td>{item.name}</td>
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

export default ExpenseReports;

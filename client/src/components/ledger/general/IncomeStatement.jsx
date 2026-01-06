import React, { useState, useEffect } from 'react';
import { ledgerService } from '../../../services/ledgerService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import DatePicker from '../../common/DatePicker';
import PrintButton from '../../common/PrintButton';
import './IncomeStatement.css';

const IncomeStatement = () => {
  const { showError } = useNotification();
  const [statement, setStatement] = useState(null);
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState(new Date(new Date().getFullYear(), 0, 1).toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    loadIncomeStatement();
  }, [startDate, endDate]);

  const loadIncomeStatement = async () => {
    try {
      setLoading(true);
      const response = await ledgerService.getIncomeStatement({ startDate, endDate });
      setStatement(response.data);
    } catch (error) {
      showError('Failed to load income statement');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!statement) return <div>Income statement not available</div>;

  return (
    <div className="income-statement">
      <div className="statement-header">
        <h2>Income Statement</h2>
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

      <div className="statement-content">
        <div className="statement-section">
          <h3>Revenue</h3>
          <div className="amount">₦{parseFloat(statement.revenue || 0).toLocaleString()}</div>
        </div>

        <div className="statement-section">
          <h3>Expenses</h3>
          <div className="amount">₦{parseFloat(statement.expenses || 0).toLocaleString()}</div>
        </div>

        <div className="statement-section highlight">
          <h3>Net Income</h3>
          <div className="amount-large">₦{parseFloat(statement.netIncome || 0).toLocaleString()}</div>
        </div>
      </div>
    </div>
  );
};

export default IncomeStatement;

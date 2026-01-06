import React, { useState, useEffect } from 'react';
import { ledgerService } from '../../../services/ledgerService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import DatePicker from '../../common/DatePicker';
import PrintButton from '../../common/PrintButton';
import './CashFlowStatement.css';

const CashFlowStatement = () => {
  const { showError } = useNotification();
  const [cashFlow, setCashFlow] = useState(null);
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState(new Date(new Date().getFullYear(), 0, 1).toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    loadCashFlowStatement();
  }, [startDate, endDate]);

  const loadCashFlowStatement = async () => {
    try {
      setLoading(true);
      const response = await ledgerService.getCashFlowStatement({ startDate, endDate });
      setCashFlow(response.data);
    } catch (error) {
      showError('Failed to load cash flow statement');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!cashFlow) return <div>Cash flow statement not available</div>;

  return (
    <div className="cash-flow-statement">
      <div className="statement-header">
        <h2>Cash Flow Statement</h2>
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
          <h3>Operating Activities</h3>
          <div className="amount">₦{parseFloat(cashFlow.operating || 0).toLocaleString()}</div>
        </div>

        <div className="statement-section">
          <h3>Investing Activities</h3>
          <div className="amount">₦{parseFloat(cashFlow.investing || 0).toLocaleString()}</div>
        </div>

        <div className="statement-section">
          <h3>Financing Activities</h3>
          <div className="amount">₦{parseFloat(cashFlow.financing || 0).toLocaleString()}</div>
        </div>

        <div className="statement-section highlight">
          <h3>Net Cash Flow</h3>
          <div className="amount-large">₦{parseFloat(cashFlow.netCashFlow || 0).toLocaleString()}</div>
        </div>
      </div>
    </div>
  );
};

export default CashFlowStatement;

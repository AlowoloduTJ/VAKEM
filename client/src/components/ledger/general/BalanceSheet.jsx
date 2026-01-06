import React, { useState, useEffect } from 'react';
import { ledgerService } from '../../../services/ledgerService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import DatePicker from '../../common/DatePicker';
import PrintButton from '../../common/PrintButton';
import './BalanceSheet.css';

const BalanceSheet = () => {
  const { showError } = useNotification();
  const [balanceSheet, setBalanceSheet] = useState(null);
  const [loading, setLoading] = useState(true);
  const [asOfDate, setAsOfDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    loadBalanceSheet();
  }, [asOfDate]);

  const loadBalanceSheet = async () => {
    try {
      setLoading(true);
      const response = await ledgerService.getBalanceSheet({ asOfDate });
      setBalanceSheet(response.data);
    } catch (error) {
      showError('Failed to load balance sheet');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!balanceSheet) return <div>Balance sheet not available</div>;

  return (
    <div className="balance-sheet">
      <div className="sheet-header">
        <h2>Balance Sheet</h2>
        <div className="header-actions">
          <DatePicker
            label="As Of Date"
            value={asOfDate}
            onChange={setAsOfDate}
          />
          <PrintButton />
        </div>
      </div>

      <div className="sheet-content">
        <div className="sheet-section">
          <h3>Assets</h3>
          <div className="amount">₦{parseFloat(balanceSheet.assets || 0).toLocaleString()}</div>
        </div>

        <div className="sheet-section">
          <h3>Liabilities</h3>
          <div className="amount">₦{parseFloat(balanceSheet.liabilities || 0).toLocaleString()}</div>
        </div>

        <div className="sheet-section">
          <h3>Equity</h3>
          <div className="amount">₦{parseFloat(balanceSheet.equity || 0).toLocaleString()}</div>
        </div>

        <div className="sheet-section highlight">
          <h3>Total</h3>
          <div className="amount-large">₦{parseFloat(balanceSheet.total || 0).toLocaleString()}</div>
        </div>
      </div>
    </div>
  );
};

export default BalanceSheet;

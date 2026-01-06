import React, { useState, useEffect } from 'react';
import { ledgerService } from '../../../services/ledgerService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import DatePicker from '../../common/DatePicker';
import PrintButton from '../../common/PrintButton';
import './TrialBalance.css';

const TrialBalance = () => {
  const { showError } = useNotification();
  const [trialBalance, setTrialBalance] = useState(null);
  const [loading, setLoading] = useState(true);
  const [asOfDate, setAsOfDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    loadTrialBalance();
  }, [asOfDate]);

  const loadTrialBalance = async () => {
    try {
      setLoading(true);
      const response = await ledgerService.getTrialBalance({ asOfDate });
      setTrialBalance(response.data);
    } catch (error) {
      showError('Failed to load trial balance');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!trialBalance) return <div>Trial balance not available</div>;

  return (
    <div className="trial-balance">
      <div className="balance-header">
        <h2>Trial Balance</h2>
        <div className="header-actions">
          <DatePicker
            label="As Of Date"
            value={asOfDate}
            onChange={setAsOfDate}
          />
          <PrintButton />
        </div>
      </div>

      <div className="balance-content">
        <div className="balance-summary">
          <div className="summary-item">
            <label>Total Debits</label>
            <span>₦{parseFloat(trialBalance.totalDebits || 0).toLocaleString()}</span>
          </div>
          <div className="summary-item">
            <label>Total Credits</label>
            <span>₦{parseFloat(trialBalance.totalCredits || 0).toLocaleString()}</span>
          </div>
          <div className={`summary-item ${trialBalance.balanced ? 'balanced' : 'unbalanced'}`}>
            <label>Balance</label>
            <span>{trialBalance.balanced ? 'Balanced' : 'Unbalanced'}</span>
          </div>
        </div>

        {trialBalance.accounts && trialBalance.accounts.length > 0 && (
          <div className="balance-table-container">
            <table className="balance-table">
              <thead>
                <tr>
                  <th>Account</th>
                  <th>Debit</th>
                  <th>Credit</th>
                </tr>
              </thead>
              <tbody>
                {trialBalance.accounts.map((account, index) => (
                  <tr key={index}>
                    <td>{account.name}</td>
                    <td>{account.debit ? `₦${parseFloat(account.debit).toLocaleString()}` : '-'}</td>
                    <td>{account.credit ? `₦${parseFloat(account.credit).toLocaleString()}` : '-'}</td>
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

export default TrialBalance;

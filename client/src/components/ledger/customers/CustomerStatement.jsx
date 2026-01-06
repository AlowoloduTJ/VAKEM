import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { ledgerService } from '../../../services/ledgerService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import DatePicker from '../../common/DatePicker';
import PrintButton from '../../common/PrintButton';
import './CustomerStatement.css';

const CustomerStatement = () => {
  const { id } = useParams();
  const { showError } = useNotification();
  const [statement, setStatement] = useState(null);
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState(new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    loadStatement();
  }, [id, startDate, endDate]);

  const loadStatement = async () => {
    try {
      setLoading(true);
      const response = await ledgerService.getCustomerStatement(id, {
        startDate,
        endDate
      });
      setStatement(response.data);
    } catch (error) {
      showError('Failed to load statement');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!statement) return <div>Statement not available</div>;

  return (
    <div className="customer-statement">
      <div className="statement-header">
        <h2>Customer Statement</h2>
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
        <div className="statement-summary">
          <div className="summary-item">
            <label>Opening Balance</label>
            <span>₦{parseFloat(statement.openingBalance || 0).toLocaleString()}</span>
          </div>
          <div className="summary-item">
            <label>Total Debits</label>
            <span>₦{parseFloat(statement.totalDebits || 0).toLocaleString()}</span>
          </div>
          <div className="summary-item">
            <label>Total Credits</label>
            <span>₦{parseFloat(statement.totalCredits || 0).toLocaleString()}</span>
          </div>
          <div className="summary-item highlight">
            <label>Closing Balance</label>
            <span>₦{parseFloat(statement.closingBalance || 0).toLocaleString()}</span>
          </div>
        </div>

        <div className="statement-table-container">
          <table className="statement-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Description</th>
                <th>Debit</th>
                <th>Credit</th>
                <th>Balance</th>
              </tr>
            </thead>
            <tbody>
              {statement.transactions?.map((transaction, index) => (
                <tr key={index}>
                  <td>{new Date(transaction.date).toLocaleDateString()}</td>
                  <td>{transaction.description}</td>
                  <td>{transaction.debit ? `₦${parseFloat(transaction.debit).toLocaleString()}` : '-'}</td>
                  <td>{transaction.credit ? `₦${parseFloat(transaction.credit).toLocaleString()}` : '-'}</td>
                  <td>₦{parseFloat(transaction.balance || 0).toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default CustomerStatement;

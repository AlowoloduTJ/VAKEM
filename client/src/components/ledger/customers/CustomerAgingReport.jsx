import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { ledgerService } from '../../../services/ledgerService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import PrintButton from '../../common/PrintButton';
import './CustomerAgingReport.css';

const CustomerAgingReport = () => {
  const { id } = useParams();
  const { showError } = useNotification();
  const [aging, setAging] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadAgingReport();
  }, [id]);

  const loadAgingReport = async () => {
    try {
      setLoading(true);
      const response = await ledgerService.getCustomerAgingReport(id);
      setAging(response.data);
    } catch (error) {
      showError('Failed to load aging report');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!aging) return <div>Aging report not available</div>;

  return (
    <div className="customer-aging-report">
      <div className="report-header">
        <h2>Customer Aging Report</h2>
        <PrintButton />
      </div>

      <div className="aging-content">
        <div className="aging-summary">
          <div className="summary-card">
            <h3>Current (0-30 days)</h3>
            <p className="amount">₦{parseFloat(aging.current || 0).toLocaleString()}</p>
          </div>
          <div className="summary-card">
            <h3>31-60 days</h3>
            <p className="amount">₦{parseFloat(aging.days31to60 || 0).toLocaleString()}</p>
          </div>
          <div className="summary-card">
            <h3>61-90 days</h3>
            <p className="amount">₦{parseFloat(aging.days61to90 || 0).toLocaleString()}</p>
          </div>
          <div className="summary-card highlight">
            <h3>Over 90 days</h3>
            <p className="amount">₦{parseFloat(aging.over90 || 0).toLocaleString()}</p>
          </div>
          <div className="summary-card total">
            <h3>Total Outstanding</h3>
            <p className="amount-large">₦{parseFloat(aging.total || 0).toLocaleString()}</p>
          </div>
        </div>

        {aging.invoices && aging.invoices.length > 0 && (
          <div className="aging-table-container">
            <table className="aging-table">
              <thead>
                <tr>
                  <th>Invoice #</th>
                  <th>Date</th>
                  <th>Due Date</th>
                  <th>Amount</th>
                  <th>Paid</th>
                  <th>Outstanding</th>
                  <th>Age (Days)</th>
                </tr>
              </thead>
              <tbody>
                {aging.invoices.map((invoice, index) => {
                  const age = Math.floor((new Date() - new Date(invoice.dueDate)) / (1000 * 60 * 60 * 24));
                  return (
                    <tr key={index}>
                      <td>{invoice.invoiceNumber}</td>
                      <td>{new Date(invoice.invoiceDate).toLocaleDateString()}</td>
                      <td>{new Date(invoice.dueDate).toLocaleDateString()}</td>
                      <td>₦{parseFloat(invoice.totalAmount || 0).toLocaleString()}</td>
                      <td>₦{parseFloat(invoice.paidAmount || 0).toLocaleString()}</td>
                      <td>₦{parseFloat(invoice.balance || 0).toLocaleString()}</td>
                      <td className={age > 90 ? 'overdue' : age > 60 ? 'warning' : ''}>{age}</td>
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

export default CustomerAgingReport;

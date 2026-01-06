import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { hrService } from '../../../services/hrService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import PrintButton from '../../common/PrintButton';
import './PayslipGeneration.css';

const PayslipGeneration = () => {
  const { employeeId } = useParams();
  const { showError } = useNotification();
  const [payslip, setPayslip] = useState(null);
  const [loading, setLoading] = useState(true);
  const [payPeriod, setPayPeriod] = useState(new Date().toISOString().split('T')[0]);

  useEffect(() => {
    loadPayslip();
  }, [employeeId, payPeriod]);

  const loadPayslip = async () => {
    try {
      setLoading(true);
      const response = await hrService.getEmployeePayrolls(employeeId, { payPeriod });
      if (response.data.items && response.data.items.length > 0) {
        setPayslip(response.data.items[0]);
      }
    } catch (error) {
      showError('Failed to load payslip');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!payslip) return <div>Payslip not available</div>;

  return (
    <div className="payslip-generation">
      <div className="payslip-header">
        <h2>Payslip</h2>
        <div className="header-actions">
          <input
            type="month"
            value={payPeriod}
            onChange={(e) => setPayPeriod(e.target.value)}
          />
          <PrintButton />
        </div>
      </div>

      <div className="payslip-content">
        <div className="payslip-section">
          <h3>Earnings</h3>
          <div className="payslip-item">
            <span>Basic Salary</span>
            <span>₦{parseFloat(payslip.basicSalary || 0).toLocaleString()}</span>
          </div>
          <div className="payslip-item">
            <span>Allowances</span>
            <span>₦{parseFloat(payslip.allowances || 0).toLocaleString()}</span>
          </div>
        </div>

        <div className="payslip-section">
          <h3>Deductions</h3>
          <div className="payslip-item">
            <span>Tax</span>
            <span>₦{parseFloat(payslip.tax || 0).toLocaleString()}</span>
          </div>
          <div className="payslip-item">
            <span>Other Deductions</span>
            <span>₦{parseFloat(payslip.otherDeductions || 0).toLocaleString()}</span>
          </div>
        </div>

        <div className="payslip-section highlight">
          <h3>Net Pay</h3>
          <div className="net-pay">₦{parseFloat(payslip.netPay || 0).toLocaleString()}</div>
        </div>
      </div>
    </div>
  );
};

export default PayslipGeneration;

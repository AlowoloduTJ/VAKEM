import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { hrService } from '../../../services/hrService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import './LeaveBalance.css';

const LeaveBalance = () => {
  const { employeeId } = useParams();
  const { showError } = useNotification();
  const [balance, setBalance] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadLeaveBalance();
  }, [employeeId]);

  const loadLeaveBalance = async () => {
    try {
      setLoading(true);
      const response = await hrService.getLeaveBalance(employeeId);
      setBalance(response.data);
    } catch (error) {
      showError('Failed to load leave balance');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <LoadingSpinner />;
  if (!balance) return <div>Leave balance not available</div>;

  return (
    <div className="leave-balance">
      <h2>Leave Balance</h2>
      <div className="balance-content">
        <div className="balance-card">
          <h3>Annual Leave</h3>
          <div className="balance-amount">
            <span className="used">{balance.annualUsed || 0}</span>
            <span className="separator">/</span>
            <span className="total">{balance.annualTotal || 0}</span>
          </div>
        </div>
        <div className="balance-card">
          <h3>Sick Leave</h3>
          <div className="balance-amount">
            <span className="used">{balance.sickUsed || 0}</span>
            <span className="separator">/</span>
            <span className="total">{balance.sickTotal || 0}</span>
          </div>
        </div>
        <div className="balance-card">
          <h3>Casual Leave</h3>
          <div className="balance-amount">
            <span className="used">{balance.casualUsed || 0}</span>
            <span className="separator">/</span>
            <span className="total">{balance.casualTotal || 0}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LeaveBalance;

import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { hrService } from '../../../services/hrService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import Table from '../../common/Table';
import './EmployeeHistory.css';

const EmployeeHistory = () => {
  const { id } = useParams();
  const { showError } = useNotification();
  const [history, setHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHistory();
  }, [id]);

  const loadHistory = async () => {
    try {
      setLoading(true);
      // Mock data - replace with actual API call
      const mockHistory = [
        { id: 1, date: new Date(), action: 'Hired', description: 'Employee hired', performedBy: 'Admin' },
        { id: 2, date: new Date(), action: 'Promoted', description: 'Promoted to Senior', performedBy: 'HR Manager' }
      ];
      setHistory(mockHistory);
    } catch (error) {
      showError('Failed to load employee history');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: 'date', label: 'Date', render: (row) => new Date(row.date).toLocaleDateString() },
    { key: 'action', label: 'Action' },
    { key: 'description', label: 'Description' },
    { key: 'performedBy', label: 'Performed By' }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="employee-history">
      <h2>Employee History</h2>
      <Table data={history} columns={columns} />
    </div>
  );
};

export default EmployeeHistory;

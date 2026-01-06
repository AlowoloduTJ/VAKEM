import React, { useState, useEffect } from 'react';
import { ledgerService } from '../../../services/ledgerService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import Table from '../../common/Table';
import DatePicker from '../../common/DatePicker';
import './GeneralLedger.css';

const GeneralLedger = () => {
  const { showError } = useNotification();
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState(new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]);
  const [endDate, setEndDate] = useState(new Date().toISOString().split('T')[0]);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });

  useEffect(() => {
    loadGeneralLedger();
  }, [pagination.page, startDate, endDate]);

  const loadGeneralLedger = async () => {
    try {
      setLoading(true);
      const response = await ledgerService.getGeneralLedger({
        page: pagination.page,
        limit: pagination.limit,
        startDate,
        endDate
      });
      
      setEntries(response.data.items || []);
      setPagination(prev => ({
        ...prev,
        total: response.data.pagination?.total || 0,
        pages: response.data.pagination?.pages || 1
      }));
    } catch (error) {
      showError('Failed to load general ledger');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: 'date', label: 'Date', render: (row) => new Date(row.date).toLocaleDateString() },
    { key: 'account', label: 'Account' },
    { key: 'description', label: 'Description' },
    { 
      key: 'debit', 
      label: 'Debit',
      render: (row) => row.debit ? `₦${parseFloat(row.debit).toLocaleString()}` : '-'
    },
    { 
      key: 'credit', 
      label: 'Credit',
      render: (row) => row.credit ? `₦${parseFloat(row.credit).toLocaleString()}` : '-'
    },
    { 
      key: 'balance', 
      label: 'Balance',
      render: (row) => `₦${parseFloat(row.balance || 0).toLocaleString()}`
    }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="general-ledger">
      <div className="ledger-header">
        <h2>General Ledger</h2>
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
      </div>

      <Table
        data={entries}
        columns={columns}
        pagination={pagination}
        onPageChange={(page) => setPagination(prev => ({ ...prev, page }))}
      />
    </div>
  );
};

export default GeneralLedger;

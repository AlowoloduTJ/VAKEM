import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ledgerService } from '../../../services/ledgerService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import Table from '../../common/Table';
import DatePicker from '../../common/DatePicker';
import './JournalEntries.css';

const JournalEntries = () => {
  const navigate = useNavigate();
  const { showError } = useNotification();
  const [entries, setEntries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });

  useEffect(() => {
    loadEntries();
  }, [pagination.page, startDate, endDate]);

  const loadEntries = async () => {
    try {
      setLoading(true);
      // Mock data - replace with actual API call
      const mockEntries = [
        { id: 1, entryNumber: 'JE-001', date: new Date(), description: 'Opening balance', debit: 100000, credit: 0 },
        { id: 2, entryNumber: 'JE-002', date: new Date(), description: 'Sales revenue', debit: 0, credit: 50000 }
      ];
      setEntries(mockEntries);
      setPagination(prev => ({ ...prev, total: mockEntries.length }));
    } catch (error) {
      showError('Failed to load journal entries');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: 'entryNumber', label: 'Entry #' },
    { key: 'date', label: 'Date', render: (row) => new Date(row.date).toLocaleDateString() },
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
      key: 'actions', 
      label: 'Actions',
      render: (row) => (
        <button className="btn-small btn-primary" onClick={() => navigate(`/ledger/journal-entries/${row.id}`)}>
          View
        </button>
      )
    }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="journal-entries">
      <div className="entries-header">
        <h2>Journal Entries</h2>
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
          <button className="btn btn-primary" onClick={() => navigate('/ledger/journal-entries/new')}>
            + New Entry
          </button>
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

export default JournalEntries;

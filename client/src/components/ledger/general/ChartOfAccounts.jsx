import React, { useState, useEffect } from 'react';
import { ledgerService } from '../../../services/ledgerService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import Table from '../../common/Table';
import SearchBar from '../../common/SearchBar';
import './ChartOfAccounts.css';

const ChartOfAccounts = () => {
  const { showError } = useNotification();
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');

  useEffect(() => {
    loadAccounts();
  }, [search]);

  const loadAccounts = async () => {
    try {
      setLoading(true);
      const response = await ledgerService.getChartOfAccounts();
      let filtered = response.data || [];
      
      if (search) {
        filtered = filtered.filter(acc => 
          acc.name.toLowerCase().includes(search.toLowerCase()) ||
          acc.code.toLowerCase().includes(search.toLowerCase())
        );
      }
      
      setAccounts(filtered);
    } catch (error) {
      showError('Failed to load chart of accounts');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: 'code', label: 'Account Code' },
    { key: 'name', label: 'Account Name' },
    { key: 'type', label: 'Type' },
    { key: 'category', label: 'Category' },
    { 
      key: 'balance', 
      label: 'Balance',
      render: (row) => `₦${parseFloat(row.balance || 0).toLocaleString()}`
    }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="chart-of-accounts">
      <div className="accounts-header">
        <h2>Chart of Accounts</h2>
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search accounts..."
        />
      </div>

      <Table data={accounts} columns={columns} />
    </div>
  );
};

export default ChartOfAccounts;

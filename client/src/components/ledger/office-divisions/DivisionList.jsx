import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ledgerService } from '../../../services/ledgerService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import Table from '../../common/Table';
import SearchBar from '../../common/SearchBar';
import './DivisionList.css';

const DivisionList = () => {
  const navigate = useNavigate();
  const { showError } = useNotification();
  const [divisions, setDivisions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });

  useEffect(() => {
    loadDivisions();
  }, [pagination.page, search]);

  const loadDivisions = async () => {
    try {
      setLoading(true);
      const response = await ledgerService.getDivisions({
        page: pagination.page,
        limit: pagination.limit,
        search
      });
      
      setDivisions(response.data.items || []);
      setPagination(prev => ({
        ...prev,
        total: response.data.pagination?.total || 0,
        pages: response.data.pagination?.pages || 1
      }));
    } catch (error) {
      showError('Failed to load divisions');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: 'code', label: 'Code' },
    { key: 'name', label: 'Name' },
    { 
      key: 'budget', 
      label: 'Budget',
      render: (row) => `₦${parseFloat(row.budget || 0).toLocaleString()}`
    },
    { 
      key: 'expenses', 
      label: 'Expenses',
      render: (row) => `₦${parseFloat(row.expenses || 0).toLocaleString()}`
    },
    { 
      key: 'balance', 
      label: 'Remaining',
      render: (row) => {
        const balance = (row.budget || 0) - (row.expenses || 0);
        return <span className={balance >= 0 ? 'positive' : 'negative'}>
          ₦{Math.abs(balance).toLocaleString()}
        </span>;
      }
    },
    { 
      key: 'actions', 
      label: 'Actions',
      render: (row) => (
        <div className="action-buttons">
          <button className="btn-small btn-primary" onClick={() => navigate(`/ledger/divisions/${row.id}`)}>
            View
          </button>
          <button className="btn-small btn-secondary" onClick={() => navigate(`/ledger/divisions/${row.id}/edit`)}>
            Edit
          </button>
        </div>
      )
    }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="division-list">
      <div className="list-header">
        <h2>Office Divisions</h2>
        <button className="btn btn-primary" onClick={() => navigate('/ledger/divisions/add')}>
          + Add Division
        </button>
      </div>

      <div className="list-filters">
        <SearchBar
          value={search}
          onChange={setSearch}
          placeholder="Search divisions..."
        />
      </div>

      <Table
        data={divisions}
        columns={columns}
        pagination={pagination}
        onPageChange={(page) => setPagination(prev => ({ ...prev, page }))}
      />
    </div>
  );
};

export default DivisionList;

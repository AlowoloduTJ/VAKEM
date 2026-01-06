import React, { useState, useEffect } from 'react';
import { auditService } from '../../../services/auditService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import Table from '../../common/Table';
import './PolicyDocuments.css';

const PolicyDocuments = () => {
  const { showError } = useNotification();
  const [policies, setPolicies] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPolicies();
  }, []);

  const loadPolicies = async () => {
    try {
      setLoading(true);
      const response = await auditService.getPolicyDocuments();
      setPolicies(response.data || []);
    } catch (error) {
      showError('Failed to load policy documents');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: 'name', label: 'Policy Name' },
    { key: 'category', label: 'Category' },
    { key: 'version', label: 'Version' },
    { key: 'lastUpdated', label: 'Last Updated', render: (row) => new Date(row.lastUpdated).toLocaleDateString() },
    { 
      key: 'actions', 
      label: 'Actions',
      render: (row) => (
        <button className="btn-small btn-primary" onClick={() => window.open(row.documentUrl, '_blank')}>
          View
        </button>
      )
    }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="policy-documents">
      <h2>Policy Documents</h2>
      <Table data={policies} columns={columns} />
    </div>
  );
};

export default PolicyDocuments;

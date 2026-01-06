import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ledgerService } from '../../../services/ledgerService';
import { useNotification } from '../../../context/NotificationContext';
import LoadingSpinner from '../../common/LoadingSpinner';
import Table from '../../common/Table';
import PrintButton from '../../common/PrintButton';
import './ClientInvoices.css';

const ClientInvoices = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { showError } = useNotification();
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [pagination, setPagination] = useState({ page: 1, limit: 10, total: 0 });

  useEffect(() => {
    loadInvoices();
  }, [id, pagination.page]);

  const loadInvoices = async () => {
    try {
      setLoading(true);
      const response = await ledgerService.getClientInvoices(id, {
        page: pagination.page,
        limit: pagination.limit
      });
      
      setInvoices(response.data.items || []);
      setPagination(prev => ({
        ...prev,
        total: response.data.pagination?.total || 0,
        pages: response.data.pagination?.pages || 1
      }));
    } catch (error) {
      showError('Failed to load invoices');
    } finally {
      setLoading(false);
    }
  };

  const columns = [
    { key: 'invoiceNumber', label: 'Invoice #' },
    { key: 'invoiceDate', label: 'Date', render: (row) => new Date(row.invoiceDate).toLocaleDateString() },
    { key: 'dueDate', label: 'Due Date', render: (row) => new Date(row.dueDate).toLocaleDateString() },
    { 
      key: 'totalAmount', 
      label: 'Amount',
      render: (row) => `₦${parseFloat(row.totalAmount || 0).toLocaleString()}`
    },
    { 
      key: 'paidAmount', 
      label: 'Paid',
      render: (row) => `₦${parseFloat(row.paidAmount || 0).toLocaleString()}`
    },
    { 
      key: 'balance', 
      label: 'Balance',
      render: (row) => `₦${parseFloat(row.balance || 0).toLocaleString()}`
    },
    { key: 'status', label: 'Status' },
    { 
      key: 'actions', 
      label: 'Actions',
      render: (row) => (
        <div className="action-buttons">
          <PrintButton onClick={() => window.print()} label="Print" />
        </div>
      )
    }
  ];

  if (loading) return <LoadingSpinner />;

  return (
    <div className="client-invoices">
      <div className="invoices-header">
        <h2>Client Invoices</h2>
        <button className="btn btn-primary" onClick={() => navigate(`/ledger/clients/${id}/invoices/add`)}>
          + New Invoice
        </button>
      </div>

      <Table
        data={invoices}
        columns={columns}
        pagination={pagination}
        onPageChange={(page) => setPagination(prev => ({ ...prev, page }))}
      />
    </div>
  );
};

export default ClientInvoices;

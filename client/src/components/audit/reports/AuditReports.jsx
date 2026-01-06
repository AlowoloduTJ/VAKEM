import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './AuditReports.css';

const AuditReports = () => {
  const reportLinks = [
    { path: '/audit/reports/compliance', label: 'Compliance Report', icon: '✓', description: 'View compliance status and metrics' },
    { path: '/audit/reports/exceptions', label: 'Exception Report', icon: '⚠️', description: 'Review system exceptions and errors' },
    { path: '/audit/reports/reconciliation', label: 'Reconciliation Report', icon: '🔄', description: 'Data reconciliation reports' },
    { path: '/audit/reports/anomalies', label: 'Anomaly Detection', icon: '🔍', description: 'Detected anomalies and suspicious activities' }
  ];

  return (
    <div className="audit-reports">
      <h2>Audit Reports</h2>
      <div className="reports-grid">
        {reportLinks.map((report, index) => (
          <Link key={index} to={report.path} className="report-card">
            <span className="report-icon">{report.icon}</span>
            <h3 className="report-title">{report.label}</h3>
            <p className="report-description">{report.description}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default AuditReports;

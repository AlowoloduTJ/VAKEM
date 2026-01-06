import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './HRReports.css';

const HRReports = () => {
  const reportLinks = [
    { path: '/hr/reports/headcount', label: 'Headcount Report', icon: '👥' },
    { path: '/hr/reports/turnover', label: 'Turnover Report', icon: '📊' },
    { path: '/hr/reports/attendance', label: 'Attendance Report', icon: '📅' },
    { path: '/hr/reports/leave', label: 'Leave Report', icon: '🏖️' },
    { path: '/hr/reports/payroll', label: 'Payroll Report', icon: '💰' }
  ];

  return (
    <div className="hr-reports">
      <h2>HR Reports</h2>
      <div className="reports-grid">
        {reportLinks.map((report, index) => (
          <Link key={index} to={report.path} className="report-card">
            <span className="report-icon">{report.icon}</span>
            <span className="report-label">{report.label}</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default HRReports;

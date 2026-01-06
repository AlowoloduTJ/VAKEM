import React from 'react';
import { Routes, Route } from 'react-router-dom';
import AuditDashboard from '../components/audit/AuditDashboard';
import AuditTrailList from '../components/audit/trails/AuditTrailList';
import AuditTrailDetails from '../components/audit/trails/AuditTrailDetails';
import UserActivityLog from '../components/audit/trails/UserActivityLog';
import SystemActivityLog from '../components/audit/trails/SystemActivityLog';
import LoginHistory from '../components/audit/trails/LoginHistory';
import AuditReports from '../components/audit/reports/AuditReports';
import ComplianceReport from '../components/audit/reports/ComplianceReport';
import ExceptionReport from '../components/audit/reports/ExceptionReport';
import ReconciliationReport from '../components/audit/reports/ReconciliationReport';
import AnomalyDetection from '../components/audit/reports/AnomalyDetection';
import PendingReviews from '../components/audit/reviews/PendingReviews';
import ReviewDetails from '../components/audit/reviews/ReviewDetails';
import ReviewHistory from '../components/audit/reviews/ReviewHistory';
import ComplianceChecklist from '../components/audit/compliance/ComplianceChecklist';
import PolicyDocuments from '../components/audit/compliance/PolicyDocuments';
import ComplianceCalendar from '../components/audit/compliance/ComplianceCalendar';
import Header from '../components/common/Header';
import Sidebar from '../components/common/Sidebar';
import Footer from '../components/common/Footer';
import './Audit.css';

const Audit = () => {
  return (
    <div className="audit-page">
      <Header />
      <div className="page-content">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<AuditDashboard />} />
            <Route path="/trails" element={<AuditTrailList />} />
            <Route path="/trails/:id" element={<AuditTrailDetails />} />
            <Route path="/trails/users/:userId" element={<UserActivityLog />} />
            <Route path="/trails/system" element={<SystemActivityLog />} />
            <Route path="/trails/login" element={<LoginHistory />} />
            <Route path="/reports" element={<AuditReports />} />
            <Route path="/reports/compliance" element={<ComplianceReport />} />
            <Route path="/reports/exceptions" element={<ExceptionReport />} />
            <Route path="/reports/reconciliation" element={<ReconciliationReport />} />
            <Route path="/reports/anomalies" element={<AnomalyDetection />} />
            <Route path="/reviews/pending" element={<PendingReviews />} />
            <Route path="/reviews/:id" element={<ReviewDetails />} />
            <Route path="/reviews/history" element={<ReviewHistory />} />
            <Route path="/compliance" element={<ComplianceChecklist />} />
            <Route path="/compliance/policies" element={<PolicyDocuments />} />
            <Route path="/compliance/calendar" element={<ComplianceCalendar />} />
          </Routes>
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default Audit;

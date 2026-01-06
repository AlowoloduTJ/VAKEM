import React from 'react';
import { Routes, Route } from 'react-router-dom';
import AdminDashboard from '../components/admin/AdminDashboard';
import UserManagement from '../components/admin/users/UserManagement';
import UserList from '../components/admin/users/UserList';
import UserForm from '../components/admin/users/UserForm';
import UserPermissions from '../components/admin/users/UserPermissions';
import UserActivityLog from '../components/admin/users/UserActivityLog';
import RoleManagement from '../components/admin/roles/RoleManagement';
import RoleList from '../components/admin/roles/RoleList';
import RoleForm from '../components/admin/roles/RoleForm';
import RolePermissions from '../components/admin/roles/RolePermissions';
import SystemSettings from '../components/admin/settings/SystemSettings';
import CompanyProfile from '../components/admin/settings/CompanyProfile';
import EmailSettings from '../components/admin/settings/EmailSettings';
import NotificationSettings from '../components/admin/settings/NotificationSettings';
import BackupSettings from '../components/admin/settings/BackupSettings';
import SecuritySettings from '../components/admin/settings/SecuritySettings';
import PendingApprovals from '../components/admin/approvals/PendingApprovals';
import ApprovalWorkflow from '../components/admin/approvals/ApprovalWorkflow';
import ApprovalHistory from '../components/admin/approvals/ApprovalHistory';
import ApprovalSettings from '../components/admin/approvals/ApprovalSettings';
import DataImport from '../components/admin/data-management/DataImport';
import DataExport from '../components/admin/data-management/DataExport';
import DataBackup from '../components/admin/data-management/DataBackup';
import DataRestore from '../components/admin/data-management/DataRestore';
import Header from '../components/common/Header';
import Sidebar from '../components/common/Sidebar';
import Footer from '../components/common/Footer';
import './Admin.css';

const Admin = () => {
  return (
    <div className="admin-page">
      <Header />
      <div className="page-content">
        <Sidebar />
        <main className="main-content">
          <Routes>
            <Route path="/" element={<AdminDashboard />} />
            <Route path="/users" element={<UserManagement />} />
            <Route path="/users/list" element={<UserList />} />
            <Route path="/users/add" element={<UserForm />} />
            <Route path="/users/:id/edit" element={<UserForm />} />
            <Route path="/users/:id/permissions" element={<UserPermissions />} />
            <Route path="/users/:id/activity" element={<UserActivityLog />} />
            <Route path="/roles" element={<RoleManagement />} />
            <Route path="/roles/list" element={<RoleList />} />
            <Route path="/roles/add" element={<RoleForm />} />
            <Route path="/roles/:id/edit" element={<RoleForm />} />
            <Route path="/roles/:id/permissions" element={<RolePermissions />} />
            <Route path="/settings" element={<SystemSettings />} />
            <Route path="/settings/company" element={<CompanyProfile />} />
            <Route path="/settings/email" element={<EmailSettings />} />
            <Route path="/settings/notifications" element={<NotificationSettings />} />
            <Route path="/settings/backup" element={<BackupSettings />} />
            <Route path="/settings/security" element={<SecuritySettings />} />
            <Route path="/approvals/pending" element={<PendingApprovals />} />
            <Route path="/approvals/workflow" element={<ApprovalWorkflow />} />
            <Route path="/approvals/history" element={<ApprovalHistory />} />
            <Route path="/approvals/settings" element={<ApprovalSettings />} />
            <Route path="/data/import" element={<DataImport />} />
            <Route path="/data/export" element={<DataExport />} />
            <Route path="/data/backup" element={<DataBackup />} />
            <Route path="/data/restore" element={<DataRestore />} />
          </Routes>
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default Admin;

import React from 'react';
import Header from '../components/common/Header';
import Sidebar from '../components/common/Sidebar';
import Footer from '../components/common/Footer';
import './Help.css';

const Help = () => {
  const helpSections = [
    {
      title: 'Getting Started',
      items: [
        'How to log in',
        'Navigating the dashboard',
        'Understanding user roles',
        'Basic operations'
      ]
    },
    {
      title: 'Warehouse Management',
      items: [
        'Adding inventory items',
        'Managing stock levels',
        'Creating bulk purchases',
        'Stock transfers'
      ]
    },
    {
      title: 'Production Management',
      items: [
        'Creating production orders',
        'Material requisitions',
        'Tracking production progress',
        'Quality control'
      ]
    },
    {
      title: 'Ledger & Finance',
      items: [
        'Managing clients and customers',
        'Recording transactions',
        'Generating statements',
        'Financial reports'
      ]
    },
    {
      title: 'HR Management',
      items: [
        'Employee management',
        'Attendance tracking',
        'Leave management',
        'Payroll processing'
      ]
    },
    {
      title: 'System Administration',
      items: [
        'User management',
        'Role and permissions',
        'System settings',
        'Data backup and restore'
      ]
    }
  ];

  return (
    <div className="help-page">
      <Header />
      <div className="page-content">
        <Sidebar />
        <main className="main-content">
          <div className="help-container">
            <h1>Help & Documentation</h1>
            
            <div className="help-sections">
              {helpSections.map((section, index) => (
                <div key={index} className="help-section">
                  <h2>{section.title}</h2>
                  <ul>
                    {section.items.map((item, itemIndex) => (
                      <li key={itemIndex}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="contact-section">
              <h2>Need More Help?</h2>
              <p>For additional support, please contact your system administrator or refer to the user manual.</p>
            </div>
          </div>
        </main>
      </div>
      <Footer />
    </div>
  );
};

export default Help;

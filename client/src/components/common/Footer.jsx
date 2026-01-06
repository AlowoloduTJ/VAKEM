import React from 'react';
import './Footer.css';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-section">
          <h4>VAKEM LOGISTICS LIMITED</h4>
          <p>Enterprise Management System</p>
        </div>
        <div className="footer-section">
          <p>&copy; {currentYear} VAKEM LOGISTICS LIMITED. All rights reserved.</p>
        </div>
        <div className="footer-section">
          <p>Version 1.0.0</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

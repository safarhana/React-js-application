import React from 'react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container footer-content">
        <p>&copy; {currentYear} EduPortal. All rights reserved.</p>
        <div className="footer-links">
          <a href="#" className="footer-link">Terms of Service</a>
          <span style={{ color: 'var(--border-glass)' }}>|</span>
          <a href="#" className="footer-link">Privacy Policy</a>
          <span style={{ color: 'var(--border-glass)' }}>|</span>
          <a href="#" className="footer-link">Contact Support</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

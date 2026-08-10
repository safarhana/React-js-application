import React from 'react';

const Header = () => {
  return (
    <header className="header">
      <div className="container header-container">
        <div className="logo-section">
          <div className="logo-dot"></div>
          <span className="logo-text">EduPortal</span>
        </div>
        <div className="nav-status">
          <span className="status-indicator"></span>
          <span>System Active</span>
        </div>
      </div>
    </header>
  );
};

export default Header;

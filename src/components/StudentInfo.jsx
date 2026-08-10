import React from 'react';

const StudentInfo = ({ id, email, isActive }) => {
  return (
    <div className="student-info-section">
      <div className="info-grid">
        <div className="info-item">
          <span className="info-label">Student ID:</span>
          <span className="info-value">{id}</span>
        </div>
        <div className="info-item">
          <span className="info-label">Email Address:</span>
          <span className="info-value">
            <a href={`mailto:${email}`}>{email}</a>
          </span>
        </div>
        <div className="info-item">
          <span className="info-label">Status:</span>
          <span className="info-value">
            {isActive ? (
              <span className="status-pill active">
                <span className="status-dot"></span>
                Student is currently active.
              </span>
            ) : (
              <span className="status-pill inactive">
                <span className="status-dot"></span>
                Student is currently inactive.
              </span>
            )}
          </span>
        </div>
      </div>
    </div>
  );
};

export default StudentInfo;

import React, { useState } from 'react';
import StudentInfo from './StudentInfo';

const StudentProfile = ({ student }) => {
  const { name, id, department, email, avatar, isActive, skills } = student;

  const [showDetails, setShowDetails] = useState(false);
  const [helloMessage, setHelloMessage] = useState('');

  const handleSayHello = () => {
    setHelloMessage('Hello, welcome to my React application!');
  };

  const toggleDetails = () => {
    setShowDetails(prev => !prev);
  };

  return (
    <div className="profile-card glass-panel">
      <div className="avatar-wrapper">
        <img src={avatar} alt={`${name}'s avatar`} className="avatar-image" />
      </div>

      <h2 className="student-name">{name}</h2>
      <div className="student-title">{department} Student</div>

      <div className="btn-group">
        <button onClick={handleSayHello} className="btn btn-primary">
          <span>👋 Say Hello</span>
        </button>
        <button onClick={toggleDetails} className="btn btn-secondary">
          <span>{showDetails ? 'Hide Details' : 'Show Details'}</span>
        </button>
      </div>

      {helloMessage && (
        <div className="hello-message">
          <span className="hello-icon">👋</span>
          <span>{helloMessage}</span>
        </div>
      )}

      {showDetails && (
        <StudentInfo id={id} email={email} isActive={isActive} />
      )}

      <div className="skills-section">
        <h3 className="section-title">Core Skills</h3>
        <div className="skills-list">
          {skills.map((skill, index) => (
            <span key={index} className="skill-tag">
              {skill}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StudentProfile;

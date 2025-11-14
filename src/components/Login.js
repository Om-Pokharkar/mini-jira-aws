import React, { useState } from 'react';
import './Login.css';

const Login = ({ onLogin }) => {
  const [selectedRole, setSelectedRole] = useState('tester');

  const handleLogin = (role) => {
    const users = {
      tester: { email: 'tester@mini-jira.com', role: 'tester' },
      developer: { email: 'developer@mini-jira.com', role: 'developer' },
      manager: { email: 'manager@mini-jira.com', role: 'manager' }
    };
    
    onLogin(users[role]);
  };

  return (
    <div className="login-container">
      <div className="login-form">
        <h2>Mini-Jira System</h2>
        <p style={{ textAlign: 'center', marginBottom: '30px', color: '#666' }}>
          Select your role to continue
        </p>
        
        <div className="role-selection">
          <div 
            className={`role-card ${selectedRole === 'tester' ? 'selected' : ''}`}
            onClick={() => setSelectedRole('tester')}
          >
            <h3>🧪 Tester</h3>
            <p>Create and report bugs</p>
          </div>
          
          <div 
            className={`role-card ${selectedRole === 'developer' ? 'selected' : ''}`}
            onClick={() => setSelectedRole('developer')}
          >
            <h3>💻 Developer</h3>
            <p>Fix and close bugs</p>
          </div>
          
          <div 
            className={`role-card ${selectedRole === 'manager' ? 'selected' : ''}`}
            onClick={() => setSelectedRole('manager')}
          >
            <h3>👔 Manager</h3>
            <p>Assign and track bugs</p>
          </div>
        </div>

        <button 
          onClick={() => handleLogin(selectedRole)}
          className="login-button"
        >
          Continue as {selectedRole}
        </button>

        <div className="note">
          <p><strong>Note:</strong> This uses role-based access without authentication for demonstration.</p>
          <p>All data is stored in real AWS DynamoDB.</p>
        </div>
      </div>
    </div>
  );
};

export default Login;
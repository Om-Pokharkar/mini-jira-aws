import React, { useState } from 'react';
import TesterDashboard from './TesterDashboard';
import DeveloperDashboard from './DeveloperDashboard';
import ManagerDashboard from './ManagerDashboard';

const Dashboard = () => {
  const [userRole, setUserRole] = useState('tester');

  return (
    <div>
      {/* Role switcher - will be replaced with real Cognito roles */}
      <div style={{ 
        background: '#e9ecef', 
        padding: '12px', 
        borderBottom: '1px solid #dee2e6',
        textAlign: 'center',
        fontSize: '14px'
      }}>
        <strong>🛠️ Development Mode - Switch Role:</strong>
        <button 
          onClick={() => setUserRole('tester')} 
          style={{ 
            margin: '0 8px', 
            background: userRole === 'tester' ? '#007bff' : '#6c757d', 
            color: 'white',
            border: 'none',
            padding: '6px 12px',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '12px'
          }}
        >
          🧪 Tester (tester@mini-jira.com)
        </button>
        <button 
          onClick={() => setUserRole('developer')} 
          style={{ 
            margin: '0 8px', 
            background: userRole === 'developer' ? '#007bff' : '#6c757d', 
            color: 'white',
            border: 'none',
            padding: '6px 12px',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '12px'
          }}
        >
          💻 Developer (developer@mini-jira.com)
        </button>
        <button 
          onClick={() => setUserRole('manager')} 
          style={{ 
            margin: '0 8px', 
            background: userRole === 'manager' ? '#007bff' : '#6c757d', 
            color: 'white',
            border: 'none',
            padding: '6px 12px',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '12px'
          }}
        >
          👔 Manager (manager@mini-jira.com)
        </button>
        <span style={{ marginLeft: '15px', fontWeight: 'bold', color: '#495057' }}>
          Current: {userRole}
        </span>
      </div>

      {userRole === 'tester' && <TesterDashboard />}
      {userRole === 'developer' && <DeveloperDashboard />}
      {userRole === 'manager' && <ManagerDashboard />}
    </div>
  );
};

export default Dashboard;
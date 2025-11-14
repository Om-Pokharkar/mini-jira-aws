import React from 'react';
import Dashboard from './components/Dashboard';
import './App.css';

function App() {
  return (
    <div className="App">
      {/* Simple header - will be replaced with Cognito auth later */}
      <div style={{
        padding: '15px 20px',
        background: '#f8f9fa',
        borderBottom: '1px solid #dee2e6',
        textAlign: 'center',
        fontWeight: 'bold',
        color: '#495057'
      }}>
        🐛 Mini-Jira Bug Tracker
        <div style={{ fontSize: '12px', fontWeight: 'normal', marginTop: '5px' }}>
          Development Mode - Cognito Users: tester@mini-jira.com | developer@mini-jira.com | manager@mini-jira.com
        </div>
      </div>
      <Dashboard />
    </div>
  );
}

export default App;
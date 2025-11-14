import React, { useState, useEffect } from 'react';
import BugCard from './BugCard';
import { getBugs, updateBug } from '../services/api';

const DeveloperDashboard = () => {
  const [bugs, setBugs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Current developer email - will come from Cognito later
  const currentDeveloper = 'developer@mini-jira.com';

  useEffect(() => {
    fetchBugs();
  }, []);

  const fetchBugs = async () => {
    try {
      setLoading(true);
      setError('');
      const bugList = await getBugs();
      
      // Filter: Only show bugs assigned to current developer AND are not closed
      const developerBugs = bugList.filter(bug => 
        bug.assignedTo === currentDeveloper && bug.status !== 'closed'
      );
      
      setBugs(developerBugs);
    } catch (error) {
      console.error('Error fetching bugs:', error);
      setError('Failed to load bugs from server');
    } finally {
      setLoading(false);
    }
  };

  const handleCloseBug = async (bugId) => {
    try {
      await updateBug(bugId, { status: 'closed' });
      fetchBugs(); // Refresh the list - closed bugs will disappear
    } catch (error) {
      console.error('Error closing bug:', error);
      alert('Failed to close bug. Please try again.');
    }
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>💻 Developer Dashboard</h1>
        <div className="user-info">Logged in as: {currentDeveloper}</div>
      </header>
      
      <div className="bugs-section">
        <h2>My Assigned Bugs ({bugs.length})</h2>
        
        {error && <div className="error">{error}</div>}
        
        {loading ? (
          <div className="loading">Loading your assigned bugs...</div>
        ) : bugs.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px', color: '#666' }}>
            <p>🎉 No bugs assigned to you!</p>
            <p><small>Bugs will appear here when a manager assigns them to you.</small></p>
          </div>
        ) : (
          <div className="bugs-grid">
            {bugs.map(bug => (
              <BugCard 
                key={bug.bugId} 
                bug={bug} 
                onCloseBug={handleCloseBug}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DeveloperDashboard;
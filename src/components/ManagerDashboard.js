import React, { useState, useEffect } from 'react';
import BugCard from './BugCard';
import { getBugs, assignBug, getDevelopers } from '../services/api';

const ManagerDashboard = () => {
  const [bugs, setBugs] = useState([]);
  const [developers, setDevelopers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [devLoading, setDevLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchBugs();
    fetchDevelopers();
  }, []);

  const fetchBugs = async () => {
    try {
      setLoading(true);
      setError('');
      const bugList = await getBugs();
      setBugs(bugList);
    } catch (error) {
      console.error('Error fetching bugs:', error);
      setError('Failed to load bugs from server');
    } finally {
      setLoading(false);
    }
  };

  const fetchDevelopers = async () => {
    try {
      setDevLoading(true);
      const devList = await getDevelopers();
      setDevelopers(devList);
    } catch (error) {
      console.error('Error fetching developers:', error);
      // Fallback to known developers
      setDevelopers([
        { email: 'developer@mini-jira.com', name: 'Developer User' }
      ]);
    } finally {
      setDevLoading(false);
    }
  };

  const handleAssignBug = async (bugId, developer) => {
    try {
      await assignBug(bugId, developer);
      fetchBugs(); // Refresh to show assignment
    } catch (error) {
      console.error('Error assigning bug:', error);
      alert('Failed to assign bug. Please try again.');
    }
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>👔 Manager Dashboard</h1>
        <div className="user-info">
          Team Developers: {developers.length}
          {devLoading && ' (loading...)'}
        </div>
      </header>
      
      <div className="bugs-section">
        <h2>All Team Bugs ({bugs.length})</h2>
        
        {error && <div className="error">{error}</div>}
        
        {loading ? (
          <div className="loading">Loading team bugs...</div>
        ) : (
          <div className="bugs-grid">
            {bugs.map(bug => (
              <BugCard 
                key={bug.bugId} 
                bug={bug} 
                onAssignBug={handleAssignBug}
                developers={developers}
                devLoading={devLoading}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ManagerDashboard;
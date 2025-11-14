import React, { useState, useEffect } from 'react';
import BugCard from './BugCard';
import CreateBugModal from './CreateBugModal';
import { getBugs, createBug } from '../services/api';

const TesterDashboard = () => {
  const [bugs, setBugs] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchBugs();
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

  const handleCreateBug = async (bugData) => {
    try {
      await createBug(bugData);
      setShowModal(false);
      fetchBugs();
    } catch (error) {
      console.error('Error creating bug:', error);
      alert('Failed to create bug. Please try again.');
    }
  };

  return (
    <div className="dashboard">
      <header className="dashboard-header">
        <h1>🧪 Tester Dashboard</h1>
        <button onClick={() => setShowModal(true)} className="btn-create">
          + Create Bug
        </button>
      </header>
      
      <div className="bugs-section">
        <h2>All Bugs ({bugs.length})</h2>
        
        {error && <div className="error">{error}</div>}
        
        {loading ? (
          <div className="loading">Loading bugs from AWS DynamoDB...</div>
        ) : (
          <div className="bugs-grid">
            {bugs.map(bug => (
              <BugCard key={bug.bugId} bug={bug} />
            ))}
          </div>
        )}
      </div>

      {showModal && (
        <CreateBugModal 
          onClose={() => setShowModal(false)}
          onSubmit={handleCreateBug}
        />
      )}
    </div>
  );
};

export default TesterDashboard;
import React, { useState } from 'react';

const BugCard = ({ bug, onCloseBug, onAssignBug, developers = [], devLoading = false }) => {
  const [selectedDeveloper, setSelectedDeveloper] = useState('');

  const getStatusColor = (status) => {
    switch (status) {
      case 'open': return '#ffeb3b';
      case 'in-progress': return '#2196f3';
      case 'closed': return '#4caf50';
      default: return '#f44336';
    }
  };

  const handleAssign = () => {
    if (selectedDeveloper && onAssignBug) {
      onAssignBug(bug.bugId, selectedDeveloper);
      setSelectedDeveloper('');
    }
  };

  const handleCloseBug = () => {
    if (onCloseBug) {
      onCloseBug(bug.bugId);
    }
  };

  return (
    <div className="bug-card" style={{ borderLeft: `4px solid ${getStatusColor(bug.status)}` }}>
      <div className="bug-header">
        <h3>{bug.title}</h3>
        <span className={`status status-${bug.status}`}>{bug.status.toUpperCase()}</span>
      </div>
      
      <p className="bug-description">{bug.description}</p>
      
      <div className="bug-meta">
        <div className="meta-item">
          <strong>Priority:</strong> <span className={`priority-${bug.priority}`}>{bug.priority}</span>
        </div>
        <div className="meta-item">
          <strong>Assigned to:</strong> {bug.assignedTo}
        </div>
        <div className="meta-item">
          <strong>Created by:</strong> {bug.createdBy}
        </div>
      </div>

      <div className="bug-actions">
        {/* Developer: Close Bug Button */}
        {onCloseBug && bug.status !== 'closed' && (
          <button 
            onClick={handleCloseBug}
            className="btn-close"
          >
            ✅ Close Bug
          </button>
        )}
        
        {/* Manager: Assign Functionality */}
        {onAssignBug && bug.assignedTo === 'Unassigned' && (
          <div className="assign-section">
            <select 
              value={selectedDeveloper}
              onChange={(e) => setSelectedDeveloper(e.target.value)}
              className="assign-select"
              disabled={devLoading}
            >
              <option value="">{devLoading ? 'Loading developers...' : 'Select Developer'}</option>
              {developers.map(dev => (
                <option key={dev.email} value={dev.email}>
                  {dev.name} ({dev.email})
                </option>
              ))}
            </select>
            <button 
              onClick={handleAssign}
              disabled={!selectedDeveloper || devLoading}
              className="btn-assign"
            >
              👤 Assign
            </button>
          </div>
        )}
        
        {/* Show assigned status */}
        {onAssignBug && bug.assignedTo !== 'Unassigned' && (
          <div className="assigned-status">
            <span className="assigned-text">Assigned to: {bug.assignedTo}</span>
          </div>
        )}
      </div>
    </div>
  );
};

export default BugCard;
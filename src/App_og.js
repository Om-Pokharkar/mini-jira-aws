import React from 'react';
import { Amplify } from 'aws-amplify';
import { withAuthenticator } from '@aws-amplify/ui-react';
import './App.css';
import Dashboard from './components/Dashboard';

// This will be configured later with your AWS values
Amplify.configure({
  Auth: {
    region: 'your-region',
    userPoolId: 'your-user-pool-id',
    userPoolWebClientId: 'your-client-id',
  }
});

function App({ user }) {
  return (
    <div className="App">
      <Dashboard user={user} />
    </div>
  );
}

export default withAuthenticator(App);
import { useEffect, useState } from 'react';
import { Authenticator } from '@aws-amplify/ui-react';
import '@aws-amplify/ui-react/styles.css';
import client from './lib/api'; 

// --- 1. The Dashboard Component (Handles the Logic) ---
// We move the hooks (useState, useEffect) here so they are "Top Level"
function Dashboard({ user, signOut }: { user: any, signOut: any }) {
  const [backendData, setBackendData] = useState<any>(null);

  useEffect(() => {
    const fetchBackendData = async () => {
      try {
        const response = await client.get('/users/me');
        setBackendData(response.data.user);
        console.log("Response from Rails:", response.data);
      } catch (error) {
        console.error("Error connecting to Rails:", error);
      }
    };

    fetchBackendData();
  }, []); // Run once on mount

  return (
    <div style={{ padding: '40px', fontFamily: 'system-ui', maxWidth: '600px', margin: '0 auto' }}>
      <h1>The Bridge is Working! 🌉</h1>
      
      <div style={{ marginTop: '20px', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
        <h3>AWS Cognito Info:</h3>
        <p><strong>Username:</strong> {user?.username}</p>
      </div>

      <div style={{ marginTop: '20px', padding: '20px', background: '#e3f2fd', borderRadius: '8px' }}>
        <h3>Rails Database Info:</h3>
        {backendData ? (
          <div>
            <p><strong>Database ID:</strong> {backendData.id}</p>
            <p><strong>Email:</strong> {backendData.email}</p>
            <p><strong>Cognito Link:</strong> {backendData.cognito_id}</p>
            <p style={{color: 'green', fontWeight: 'bold'}}>✅ Connected successfully</p>
          </div>
        ) : (
          <p>Connecting to backend... (If this takes too long, check Console)</p>
        )}
      </div>

      <button onClick={signOut} style={{ marginTop: '20px', padding: '10px 20px', background: 'black', color: 'white', border: 'none', cursor: 'pointer' }}>
        Sign out
      </button>
    </div>
  );
}

// --- 2. The Main App Component (Handles the Auth Wrapper) ---
function App() {
  return (
    <Authenticator>
      {({ signOut, user }) => (
        // We pass the user and signOut function to our new component
        <Dashboard user={user} signOut={signOut} />
      )}
    </Authenticator>
  );
}

export default App;
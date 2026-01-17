import { Authenticator } from '@aws-amplify/ui-react';
import '@aws-amplify/ui-react/styles.css'; // Default styling

function App() {
  return (
    <Authenticator>
      {({ signOut, user }) => (
        <div style={{ padding: '40px', fontFamily: 'system-ui', maxWidth: '600px', margin: '0 auto' }}>
          <h1>Hello, {user?.username}!</h1>
          <p>You have successfully authenticated with AWS Cognito.</p>
          
          <div style={{ marginTop: '20px', background: '#f5f5f5', padding: '15px', borderRadius: '8px' }}>
            <strong>Your Access Token:</strong>
            <p style={{ fontSize: '12px', wordBreak: 'break-all', color: '#666' }}>
              {/* This token is what we will send to Rails in Task 4 */}
              {user?.signInDetails?.loginId || "Token hidden for security"} 
            </p>
          </div>

          <button 
            onClick={signOut}
            style={{ 
              marginTop: '20px', 
              padding: '10px 20px', 
              background: 'black', 
              color: 'white', 
              border: 'none', 
              borderRadius: '4px',
              cursor: 'pointer' 
            }}
          >
            Sign out
          </button>
        </div>
      )}
    </Authenticator>
  );
}

export default App;
import { useEffect, useState } from 'react';
import { Authenticator } from '@aws-amplify/ui-react';
import '@aws-amplify/ui-react/styles.css';
import client from './lib/api'; 
import CreatePost from './components/CreatePost'; 
import PostList from './components/PostList';

/**
 * Dashboard Component
 * Manages the global state for the authenticated session, including 
 * fetching the synchronized local user record from Rails.
 */
function Dashboard({ user, signOut }: { user: any, signOut: any }) {
  // backendData holds the User record from our PostgreSQL database
  const [backendData, setBackendData] = useState<any>(null);
  
  // refreshFeed is a toggle used to trigger a re-fetch in the PostList child
  const [refreshFeed, setRefreshFeed] = useState(0); 

  /**
   * Fetches the local user "mirror" record.
   * This allows us to compare user IDs for social features like Edit/Delete.
   */
  const fetchBackendData = async () => {
    try {
      const response = await client.get('/users/me'); 
      setBackendData(response.data.user);
    } catch (error) {
      console.error("Error connecting to Rails backend:", error);
    }
  };

  useEffect(() => {
    fetchBackendData();
  }, []);

  return (
    <div style={{ 
      padding: '40px', 
      fontFamily: 'system-ui', 
      maxWidth: '900px', 
      margin: '0 auto', 
      minHeight: '100vh',
      backgroundColor: '#121212',
      color: '#ffffff'
    }}>
      <header style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        marginBottom: '40px',
        borderBottom: '1px solid #333',
        paddingBottom: '20px'
      }}>
        <div>
          <h1 style={{ margin: 0 }}>Social Platform 🚀</h1>
          <p style={{ margin: '5px 0 0 0', color: '#888' }}>
            Welcome back, {backendData?.username || user?.username}
          </p>
        </div>
        <button 
          onClick={signOut} 
          style={{ 
            padding: '10px 20px', 
            cursor: 'pointer', 
            backgroundColor: '#333', 
            color: 'white', 
            border: 'none', 
            borderRadius: '5px' 
          }}
        >
          Sign Out
        </button>
      </header>

      <main>
        {/* Section 1: Create a New Post */}
        <section style={{ marginBottom: '50px' }}>
          <CreatePost onPostCreated={() => setRefreshFeed(prev => prev + 1)} />
        </section>

        <hr style={{ border: 'none', borderTop: '1px solid #333', margin: '40px 0' }} />

        {/* Section 2: Global Community Feed */}
        <section>
          <h2 style={{ marginBottom: '20px' }}>Community Feed 🌎</h2>
          <PostList 
            refreshTrigger={refreshFeed} 
            currentUser={backendData} 
          />
        </section>
      </main>

      <footer style={{ marginTop: '60px', padding: '20px 0', borderTop: '1px solid #333', textAlign: 'center' }}>
        <div style={{ padding: '10px', background: '#1a1a1a', fontSize: '12px', color: '#666', borderRadius: '4px', display: 'inline-block' }}>
          Backend Status: {backendData ? `✅ Connected to DB (User ID: ${backendData.id})` : '📡 Connecting...'}
        </div>
      </footer>
    </div>
  );
}

/**
 * Main App Entry
 * Wrapped with AWS Amplify Authenticator to handle Cognito Auth
 */
function App() {
  return (
    <Authenticator>
      {({ signOut, user }) => (
        <Dashboard user={user} signOut={signOut} />
      )}
    </Authenticator>
  );
}

export default App;
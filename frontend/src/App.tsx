import { useEffect, useState } from 'react';
import { Authenticator } from '@aws-amplify/ui-react';
import '@aws-amplify/ui-react/styles.css';
import client from './lib/api'; 
import CreatePost from './components/CreatePost'; 
import PostList from './components/PostList';

function Dashboard({ user, signOut }: { user: any, signOut: any }) {
  const [backendData, setBackendData] = useState<any>(null);
  // This state acts as a signal. When it changes (increments), the PostList re-fetches.
  const [refreshFeed, setRefreshFeed] = useState(0); 

  const fetchBackendData = async () => {
    try {
      const response = await client.get('/users/me');
      setBackendData(response.data.user);
    } catch (error) {
      console.error("Error connecting to Rails:", error);
    }
  };

  useEffect(() => {
    fetchBackendData();
  }, []);

  return (
    <div style={{ padding: '40px', fontFamily: 'system-ui', maxWidth: '800px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1>Social Platform 🚀</h1>
        <div style={{display: 'flex', gap: '10px', alignItems: 'center'}}>
          <span>Hello, {user?.username}</span>
          <button onClick={signOut} style={{ padding: '5px 10px', cursor: 'pointer' }}>Sign Out</button>
        </div>
      </div>

      {/* 1. The Upload Form */}
      {/* When a post is created, we increment the number to tell PostList to reload */}
      <CreatePost onPostCreated={() => setRefreshFeed(prev => prev + 1)} />

      <hr style={{ margin: '30px 0', border: 'none', borderTop: '1px solid #eee' }} />

      {/* 2. The Feed */}
      <h3>Recent Posts</h3>
      {/* We pass the trigger number down to the component */}
      <PostList refreshTrigger={refreshFeed} />

      {/* 3. Debug Info */}
      <div style={{ marginTop: '40px', padding: '10px', background: '#f5f5f5', fontSize: '12px', color: '#666', borderRadius: '4px' }}>
        Status: {backendData ? `✅ Connected to DB (ID: ${backendData.id})` : 'Connecting to database...'}
      </div>
    </div>
  );
}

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
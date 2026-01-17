import React from 'react';
import { Authenticator } from '@aws-amplify/ui-react';
import '@aws-amplify/ui-react/styles.css';

// Import your Components
import SubscribeButton from './components/SubscribeButton';
import CreatePostForm from './components/CreatePostForm';
import Feed from './components/Feed';

function App() {
  return (
    <Authenticator>
      {({ signOut, user }) => (
        <div className="min-h-screen bg-gray-900 text-white p-8">
          <div className="max-w-3xl mx-auto">
            
            {/* --- HEADER --- */}
            <div className="flex justify-between items-center mb-8 border-b border-gray-700 pb-4">
              <h1 className="text-3xl font-bold flex items-center gap-2">
                Social Platform 🚀
              </h1>
              
              <div className="flex items-center gap-4">
                {/* 1. The New Subscribe Button */}
                <SubscribeButton />

                {/* 2. User Info & Sign Out */}
                <div className="text-right">
                  <p className="text-xs text-gray-400 mb-1">Hello, {user?.username?.slice(0,8)}...</p>
                  <button 
                    onClick={signOut}
                    className="bg-gray-700 hover:bg-gray-600 text-sm px-3 py-1 rounded transition"
                  >
                    Sign Out
                  </button>
                </div>
              </div>
            </div>

            {/* --- BODY --- */}
            <div className="space-y-8">
              <CreatePostForm />
              <Feed />
            </div>

          </div>
        </div>
      )}
    </Authenticator>
  );
}

export default App;
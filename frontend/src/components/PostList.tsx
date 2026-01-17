import { useEffect, useState } from 'react';
import client from '../lib/api';
import PostDetailModal from './PostDetailModal';

export default function PostList({ refreshTrigger, currentUser }: { refreshTrigger: number, currentUser: any }) {
  const [posts, setPosts] = useState<any[]>([]);
  const [selectedPost, setSelectedPost] = useState<any>(null);

  const fetchPosts = async () => {
    try {
      const response = await client.get('/posts');
      setPosts(response.data);
    } catch (error) { console.error(error); }
  };

  useEffect(() => { fetchPosts(); }, [refreshTrigger]);

  return (
    <div style={{ display: 'grid', gap: '20px', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))' }}>
      {posts.map((post) => (
        <div 
          key={post.id} 
          style={{ cursor: 'pointer', border: '1px solid #333', borderRadius: '12px', background: '#1a1a1a', overflow: 'hidden' }}
          onClick={() => setSelectedPost(post)}
        >
          <img src={post.image_url} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
          <div style={{ padding: '12px' }}>
            <p style={{ margin: '0 0 8px 0', fontWeight: 'bold' }}>{post.title}</p>
            <div style={{ display: 'flex', justifyContent: 'space-between', color: '#888', fontSize: '13px' }}>
              <span>by {post.author}</span>
              <div>
                <span>❤️ {post.likes_count}</span> &nbsp;
                <span>💬 {post.comments?.length || 0}</span>
              </div>
            </div>
          </div>
        </div>
      ))}

      {selectedPost && (
        <PostDetailModal 
          post={selectedPost} 
          currentUser={currentUser}
          onClose={() => setSelectedPost(null)} 
          onUpdate={fetchPosts} 
        />
      )}
    </div>
  );
}
import { useEffect, useState } from 'react';
import client from '../lib/api';
import PostDetailModal from './PostDetailModal';

interface Post {
  id: number;
  title: string;
  image_url: string;
}

export default function PostList({ refreshTrigger }: { refreshTrigger: number }) {
  const [posts, setPosts] = useState<Post[]>([]);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchPosts = async () => {
    try {
      const response = await client.get('/posts');
      setPosts(response.data);
    } catch (error) {
      console.error("Error fetching posts:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, [refreshTrigger]);

  if (loading) return <p style={{ textAlign: 'center' }}>Loading your feed...</p>;

  return (
    <div style={{ 
      display: 'grid', 
      gap: '20px', 
      gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
      paddingBottom: '50px'
    }}>
      {posts.map((post) => (
        <div 
          key={post.id} 
          onClick={() => setSelectedPost(post)} 
          style={{ 
            cursor: 'pointer', 
            border: '1px solid #333', 
            borderRadius: '12px', 
            overflow: 'hidden', 
            background: '#1a1a1a',
            transition: 'transform 0.2s',
          }}
          onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.02)'}
          onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}
        >
          <div style={{ width: '100%', height: '180px', background: '#222' }}>
            {post.image_url ? (
              <img src={post.image_url} style={{ width: '100%', height: '100%', objectFit: 'cover' }} alt={post.title} />
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: '#666' }}>No Image</div>
            )}
          </div>
          <div style={{ padding: '12px', borderTop: '1px solid #333' }}>
            <p style={{ margin: 0, fontSize: '14px', fontWeight: 500, color: '#eee' }}>{post.title}</p>
          </div>
        </div>
      ))}

      {/* Pop-up Modal */}
      {selectedPost && (
        <PostDetailModal 
          post={selectedPost} 
          onClose={() => setSelectedPost(null)} 
          onUpdate={() => {
            fetchPosts(); 
            setSelectedPost(null);
          }} 
        />
      )}

      {posts.length === 0 && <p style={{ gridColumn: '1/-1', textAlign: 'center', color: '#666' }}>No posts yet. Upload your first photo above!</p>}
    </div>
  );
}
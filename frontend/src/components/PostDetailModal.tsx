import { useState } from 'react';
import client from '../lib/api';

export default function PostDetailModal({ post, currentUser, onClose, onUpdate }: any) {
  const [isLiked, setIsLiked] = useState(post.liked_by_me);
  const [likesCount, setLikesCount] = useState(post.likes_count);
  const [commentText, setCommentText] = useState('');

  const handleToggleLike = async () => {
    try {
      const response = await client.post(`/posts/${post.id}/toggle_like`);
      setIsLiked(response.data.liked);
      setLikesCount(response.data.likes_count);
      onUpdate(); // Update background feed
    } catch (err) { console.error(err); }
  };

  const handleAddComment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    try {
      await client.post(`/posts/${post.id}/comments`, { body: commentText });
      setCommentText('');
      onUpdate(); // Refresh the full post data with new comment
    } catch (err) { console.error(err); }
  };

  return (
    <div style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.9)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 2000 }}>
      <div style={{ background: '#1a1a1a', color: 'white', borderRadius: '15px', width: '90%', maxWidth: '900px', display: 'flex', height: '80vh' }}>
        
        {/* Left: Big Image */}
        <div style={{ flex: 1.5, background: '#000', display: 'flex', alignItems: 'center' }}>
          <img src={post.image_url} style={{ width: '100%', maxHeight: '100%', objectFit: 'contain' }} />
        </div>

        {/* Right: Interaction Panel */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', borderLeft: '1px solid #333' }}>
          <div style={{ padding: '20px', borderBottom: '1px solid #333' }}>
            <h3>{post.title}</h3>
            <p style={{ color: '#888', margin: 0 }}>Posted by {post.author}</p>
          </div>

          {/* Social Buttons Section */}
          <div style={{ padding: '15px 20px', borderBottom: '1px solid #333', display: 'flex', gap: '20px' }}>
            <button onClick={handleToggleLike} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '20px', display: 'flex', alignItems: 'center', gap: '5px', color: 'white' }}>
              {isLiked ? '❤️' : '🤍'} <span style={{fontSize: '14px'}}>{likesCount}</span>
            </button>
            <span style={{ fontSize: '20px', display: 'flex', alignItems: 'center', gap: '5px' }}>
              💬 <span style={{fontSize: '14px'}}>{post.comments?.length || 0}</span>
            </span>
          </div>

          {/* Comments List Section */}
          <div style={{ flex: 1, overflowY: 'auto', padding: '20px' }}>
            {post.comments?.map((c: any) => (
              <div key={c.id} style={{ marginBottom: '15px', borderBottom: '1px solid #222', paddingBottom: '8px' }}>
                <strong style={{ fontSize: '13px', color: '#007bff' }}>{c.author}</strong>
                <p style={{ margin: '4px 0 0 0', fontSize: '14px' }}>{c.body}</p>
              </div>
            ))}
          </div>

          {/* Add Comment Section */}
          <form onSubmit={handleAddComment} style={{ padding: '20px', borderTop: '1px solid #333', display: 'flex', gap: '10px' }}>
            <input 
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
              placeholder="Write a comment..."
              style={{ flex: 1, padding: '10px', borderRadius: '5px', background: '#333', border: 'none', color: 'white' }}
            />
            <button type="submit" style={{ padding: '10px 15px', background: '#007bff', color: 'white', border: 'none', borderRadius: '5px', fontWeight: 'bold' }}>Post</button>
          </form>

          <button onClick={onClose} style={{ padding: '15px', background: '#222', border: 'none', color: 'white', borderBottomRightRadius: '15px' }}>Close Window</button>
        </div>
      </div>
    </div>
  );
}
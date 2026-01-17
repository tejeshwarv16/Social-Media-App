import { useState } from 'react';
import client from '../lib/api';

interface Post {
  id: number;
  title: string;
  image_url: string;
}

export default function PostDetailModal({ post, onClose, onUpdate }: { post: Post, onClose: () => void, onUpdate: () => void }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newTitle, setNewTitle] = useState(post.title);

  const handleDelete = async () => {
    if (!window.confirm("Are you sure you want to delete this post?")) return;
    try {
      await client.delete(`/posts/${post.id}`);
      onUpdate(); // Refresh the list
      onClose();  // Close modal
    } catch (err) {
      console.error("Delete failed:", err);
    }
  };

  const handleUpdate = async () => {
    try {
      await client.patch(`/posts/${post.id}`, { title: newTitle });
      setIsEditing(false);
      onUpdate();
    } catch (err) {
      console.error("Update failed:", err);
    }
  };

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0, right: 0, bottom: 0,
      backgroundColor: 'rgba(0,0,0,0.85)', display: 'flex',
      justifyContent: 'center', alignItems: 'center', zIndex: 2000
    }}>
      <div style={{
        background: '#1a1a1a', color: 'white', padding: '30px',
        borderRadius: '15px', maxWidth: '600px', width: '90%',
        position: 'relative', boxShadow: '0 10px 30px rgba(0,0,0,0.5)'
      }}>
        <button onClick={onClose} style={{
          position: 'absolute', top: '15px', right: '15px',
          background: 'none', border: 'none', color: 'white',
          fontSize: '24px', cursor: 'pointer'
        }}>×</button>

        {post.image_url ? (
          <img src={post.image_url} style={{ width: '100%', borderRadius: '10px', maxHeight: '400px', objectFit: 'contain' }} alt={post.title} />
        ) : (
          <div style={{ height: '200px', background: '#333', borderRadius: '10px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            No Image Found
          </div>
        )}

        <div style={{ marginTop: '20px' }}>
          {isEditing ? (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <input 
                value={newTitle} 
                onChange={(e) => setNewTitle(e.target.value)} 
                style={{ padding: '10px', borderRadius: '5px', border: '1px solid #444', background: '#333', color: 'white' }} 
              />
              <div style={{ display: 'flex', gap: '10px' }}>
                <button onClick={handleUpdate} style={{ flex: 1, padding: '10px', background: '#28a745', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>Save Changes</button>
                <button onClick={() => setIsEditing(false)} style={{ padding: '10px', background: '#666', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>Cancel</button>
              </div>
            </div>
          ) : (
            <div>
              <h2 style={{ marginBottom: '20px' }}>{post.title}</h2>
              <div style={{ display: 'flex', gap: '15px' }}>
                <button onClick={() => setIsEditing(true)} style={{ flex: 1, padding: '10px', background: '#ffc107', color: 'black', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>Edit Caption</button>
                <button onClick={handleDelete} style={{ flex: 1, padding: '10px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}>Delete Post</button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
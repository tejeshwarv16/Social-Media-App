import { useState } from 'react';
import client from '../lib/api';

export default function CreatePost({ onPostCreated }: { onPostCreated: () => void }) {
  const [title, setTitle] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !title) return alert("Please select a file and enter a title");

    setUploading(true);
    
    // 1. Prepare the data (Must use FormData for files!)
    const formData = new FormData();
    formData.append('title', title);
    formData.append('image', file);

    try {
      // 2. Send to Rails 
      // We explicitly set the header here to override any defaults and ensure 
      // the browser sends the file correctly.
      await client.post('/posts', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        }
      });
      
      alert('Post created!');
      setTitle('');
      setFile(null);
      
      // 3. Trigger the feed refresh in the parent component
      onPostCreated(); 
    } catch (error) {
      console.error("Upload failed:", error);
      alert("Upload failed. Check console.");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div style={{ border: '1px solid #ccc', padding: '20px', borderRadius: '8px', marginBottom: '20px' }}>
      <h3>📸 Upload a Photo</h3>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        
        <input 
          type="text" 
          placeholder="Caption your post..." 
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          style={{ padding: '8px', fontSize: '16px' }}
        />

        <input 
          type="file" 
          accept="image/*"
          onChange={(e) => setFile(e.target.files ? e.target.files[0] : null)}
        />

        <button 
          type="submit" 
          disabled={uploading}
          style={{ 
            padding: '10px', 
            background: uploading ? '#ccc' : '#007bff', 
            color: 'white', 
            border: 'none', 
            cursor: 'pointer' 
          }}
        >
          {uploading ? 'Uploading...' : 'Post it!'}
        </button>
      </form>
    </div>
  );
}
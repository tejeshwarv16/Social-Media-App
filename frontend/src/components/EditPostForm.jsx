import { useState, useEffect } from 'react';
import axios from 'axios';

const EditPostForm = ({ post, onCancel, onSuccess }) => {
  const [title, setTitle] = useState(post.title || '');
  const [body, setBody] = useState(post.body || ''); // Assuming you have a body/caption
  
  // State for the image currently saved on the server
  const [currentImageUrl, setCurrentImageUrl] = useState(post.image_url);
  
  // State for a NEW image selected by the user
  const [newImageFile, setNewImageFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState(null);

  // Handle file selection
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setNewImageFile(file);
      // Create a temporary local URL for immediate preview
      setPreviewUrl(URL.createObjectURL(file));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const formData = new FormData();
    formData.append('title', title);
    formData.append('body', body);
    
    // Only append the image if the user actually selected a new one
    if (newImageFile) {
      formData.append('image', newImageFile);
    }

    try {
      const response = await axios.put(`/api/posts/${post.id}`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          // Authorization headers handled by your interceptor usually
        },
      });
      onSuccess(response.data);
    } catch (error) {
      console.error("Error updating post:", error);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="p-4 bg-white rounded shadow">
      <h2 className="text-xl mb-4">Edit Post</h2>

      {/* Title Input */}
      <div className="mb-4">
        <label className="block text-sm font-bold mb-2">Caption</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full p-2 border rounded"
        />
      </div>

      {/* Image Preview & Input */}
      <div className="mb-4">
        <label className="block text-sm font-bold mb-2">Image</label>
        
        {/* Logic: Show new preview if exists, otherwise show existing server image */}
        <div className="mb-2">
          {previewUrl ? (
            <img src={previewUrl} alt="New Preview" className="h-32 object-cover rounded" />
          ) : currentImageUrl ? (
            <img src={currentImageUrl} alt="Current" className="h-32 object-cover rounded opacity-75" />
          ) : (
            <p className="text-gray-500 text-sm">No image attached</p>
          )}
        </div>

        <input
          type="file"
          accept="image/*"
          onChange={handleImageChange}
          className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100"
        />
      </div>

      <div className="flex gap-2">
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
          Save Changes
        </button>
        <button type="button" onClick={onCancel} className="bg-gray-300 text-gray-700 px-4 py-2 rounded hover:bg-gray-400">
          Cancel
        </button>
      </div>
    </form>
  );
};

export default EditPostForm;
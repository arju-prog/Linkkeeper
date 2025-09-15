// src/components/AddLinkForm.jsx
import React, { useState } from 'react';

const API_URL = 'http://localhost:5666/api/links';

function AddLinkForm({ onLinkAdded }) {
  const [url, setUrl] = useState('');
  const [title, setTitle] = useState('');
  const [tags, setTags] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!url || !title) {
      alert('URL and Title are required!');
      return;
    }

    const tagsArray = tags.split(',').map(tag => tag.trim()).filter(tag => tag !== '');

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url, title, tags: tagsArray }),
      });

      if (response.ok) {
        setUrl('');
        setTitle('');
        setTags('');
        onLinkAdded();
      } else {
        alert('Failed to add link.');
      }
    } catch (error) {
      console.error('Error adding link:', error);
      alert('An error occurred.');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="add-link-form">
      <h3>Add a New Link</h3>
      <input type="url" placeholder="URL (e.g., https://react.dev)" value={url} onChange={(e) => setUrl(e.target.value)} className="form-input" required />
      <input type="text" placeholder="Title" value={title} onChange={(e) => setTitle(e.target.value)} className="form-input" required />
      <input type="text" placeholder="Tags (comma-separated, e.g., react, js)" value={tags} onChange={(e) => setTags(e.target.value)} className="form-input" />
      <button type="submit" className="primary-button">Add Link</button>
    </form>
  );
}

export default AddLinkForm;
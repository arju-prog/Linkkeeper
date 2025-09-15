// src/App.jsx
import React, { useState, useEffect } from 'react';
import AddLinkForm from './components/AddLinkForm';
import LinkCard from './components/LinkCard';

const API_URL = 'http://localhost:5666/api/links';

function App() {
  const [links, setLinks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchLinks = async () => {
    try {
      const response = await fetch(`${API_URL}?search=${searchTerm}`);
      if (!response.ok) throw new Error('Network response was not ok');
      const data = await response.json();
      setLinks(data);
    } catch (error) {
      console.error("Failed to fetch links:", error);
    }
  };

  useEffect(() => {
    fetchLinks();
  }, [searchTerm]);

  const handleLinkChange = () => {
    fetchLinks();
  };

  return (
    <div className="app-container">
      <h1>LinkKeeper</h1>
      <p className="subtitle">Your Personal Bookmark Manager</p>
      
      <AddLinkForm onLinkAdded={handleLinkChange} />
      
      <hr />

      <h2>My Links</h2>
      <input
        type="text"
        placeholder="Search by title or description..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        className="search-input"
      />
      
      <div>
        {links.length > 0 ? (
          links.map(link => (
            <LinkCard key={link._id} link={link} onLinkDeleted={handleLinkChange} />
          ))
        ) : (
          <p>No links found. Add one above!</p>
        )}
      </div>
    </div>
  );
}

export default App;
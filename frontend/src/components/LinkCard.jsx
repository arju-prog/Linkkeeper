// src/components/LinkCard.jsx
import React from 'react';

const API_URL = 'http://localhost:5666/api/links';

function LinkCard({ link, onLinkDeleted }) {
  
  const handleDelete = async () => {
    if (window.confirm(`Are you sure you want to delete "${link.title}"?`)) {
      try {
        const response = await fetch(`${API_URL}/${link._id}`, {
          method: 'DELETE',
        });
        if (response.ok) {
          onLinkDeleted();
        } else {
          alert('Failed to delete the link.');
        }
      } catch (error) {
        console.error('Error deleting link:', error);
        alert('An error occurred.');
      }
    }
  };

  const cardStyle = { border: '1px solid #ccc', borderRadius: '8px', padding: '16px', marginBottom: '16px', background: '#fff' };
  const titleStyle = { margin: '0 0 8px 0' };
  const urlStyle = { color: '#666', fontSize: '0.9em', textDecoration: 'none' };
  const tagStyle = { display: 'inline-block', background: '#e0e0e0', padding: '2px 8px', borderRadius: '12px', fontSize: '0.8em', marginRight: '5px' };
  const buttonStyle = { marginLeft: '10px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer', padding: '4px 8px' };

  return (
    <div style={cardStyle}>
      <h3 style={titleStyle}>
        <a href={link.url} target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'none', color: '#007bff' }}>
          {link.title}
        </a>
        <button onClick={handleDelete} style={buttonStyle}>Delete</button>
        {/* Edit button can be added here */}
      </h3>
      <a href={link.url} target="_blank" rel="noopener noreferrer" style={urlStyle}>{link.url}</a>
      <div style={{ marginTop: '10px' }}>
        {link.tags.map(tag => (
          <span key={tag} style={tagStyle}>{tag}</span>
        ))}
      </div>
    </div>
  );
}

export default LinkCard;
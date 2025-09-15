// routes/link.routes.js
const express = require('express');
const router = express.Router();
const Link = require('../models/link.model');

// --- C R U D   O P E R A T I O N S ---

// 1. GET all links (with search and tag filtering)
//    Example: GET /api/links?tag=js&search=react
router.get('/', async (req, res) => {
  try {
    const { tag, search } = req.query;
    let filter = {};

    if (tag) {
      filter.tags = tag; // Find links that have this tag in their tags array
    }

    if (search) {
      // Use a regex for a case-insensitive search on title and description
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }
    
    const links = await Link.find(filter).sort({ createdAt: -1 }); // Show newest first
    res.json(links);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', async (req, res) => {
  const { url, title, description, tags } = req.body;

  if (!url || !title) {
    return res.status(400).json({ message: 'URL and Title are required.' });
  }

  const newLink = new Link({
    url,
    title,
    description,
    tags
  });

  try {
    const savedLink = await newLink.save();
    res.status(201).json(savedLink);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});


router.patch('/:id', async (req, res) => {
  try {
    const updatedLink = await Link.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true } 
    );
    if (!updatedLink) return res.status(404).json({ message: 'Link not found' });
    res.json(updatedLink);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});


router.delete('/:id', async (req, res) => {
  try {
    const link = await Link.findByIdAndDelete(req.params.id);
    if (!link) return res.status(404).json({ message: 'Link not found' });
    res.json({ message: 'Link deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


module.exports = router;
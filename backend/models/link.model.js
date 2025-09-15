// models/link.model.js
const mongoose = require('mongoose');

const LinkSchema = new mongoose.Schema({
  // userId will be added later when we implement authentication
  // userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  url: {
    type: String,
    required: [true, 'URL is required.'],
    trim: true
  },
  title: {
    type: String,
    required: [true, 'Title is required.'],
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  tags: {
    type: [String],
    default: []
  }
}, {
  timestamps: true // This will add `createdAt` and `updatedAt` fields
});

const Link = mongoose.model('Link', LinkSchema);

module.exports = Link;
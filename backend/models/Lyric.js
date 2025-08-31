const mongoose = require('mongoose');

const lyricSchema = new mongoose.Schema({
  author: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  content: String,
  annotations: [{ text: String, explanation: String }],
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Lyric', lyricSchema);

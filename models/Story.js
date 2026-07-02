const mongoose = require('mongoose');
const storySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  image: String,
  expiresAt: { type: Date, default: () => Date.now() + 24*60*60*1000 },
}, { timestamps: true });
module.exports = mongoose.model('Story', storySchema);

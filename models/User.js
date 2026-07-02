const mongoose = require('mongoose');
const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  profilePic: { type: String, default: '' },
  bio: { type: String, default: '' },
  certified: { type: Boolean, default: false },
  theme: { type: String, default: 'dark' },
}, { timestamps: true });
module.exports = mongoose.model('User', userSchema);

// models/User.js
// User.js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String },
  email: { type: String, unique: true, required: true },
  passwordHash: { type: String }, // we'll add bcrypt later
  avatarUrl: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);

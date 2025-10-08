const mongoose = require('mongoose');

const memberSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    department: { type: String, required: true },
    year: { type: String, required: true },
    bio: { type: String },
    profileImageUrl: { type: String },
    rollNo: { type: String, required: true, unique: true },
    passwordHash: { type: String },
    isAdmin: { type: Boolean, default: false },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Member', memberSchema);



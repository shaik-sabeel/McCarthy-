const mongoose = require('mongoose');

const pendingMemberSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    department: { type: String, required: true },
    year: { type: String, required: true },
    bio: { type: String },
    profileImageUrl: { type: String },
    rollNo: { type: String, unique: true },
    passwordHash: { type: String, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('PendingMember', pendingMemberSchema);



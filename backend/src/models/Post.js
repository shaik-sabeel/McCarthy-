const mongoose = require('mongoose');

const commentSchema = new mongoose.Schema(
  {
    authorRollNo: { type: String, required: true },
    authorName: { type: String, required: true },
    text: { type: String, required: true },
  },
  { timestamps: true }
);

const postSchema = new mongoose.Schema(
  {
    authorRollNo: { type: String, required: true },
    authorName: { type: String, required: true },
    text: { type: String, required: true },
    comments: [commentSchema],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Post', postSchema);



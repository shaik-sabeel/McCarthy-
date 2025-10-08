const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Basic health route
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'McCarthy Club API' });
});

// Routes
app.use('/api/register', require('./routes/register'));
app.use('/api/admin', require('./routes/admin'));
app.use('/api/events', require('./routes/events'));
app.use('/api/posts', require('./routes/posts'));
app.use('/api/users', require('./routes/users'));
app.use('/api', require('./routes/auth'));

// Database
const mongoUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mccarthy_club';

async function start() {
  try {
    await mongoose.connect(mongoUri);
    const port = process.env.PORT || 5000;
    app.listen(port, () => {
      console.log(`McCarthy Club API listening on http://localhost:${port}`);
    });
  } catch (err) {
    console.error('Failed to start server', err);
    process.exit(1);
  }
}

start();



const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Member = require('./src/models/Member');
require('dotenv').config();

async function createAdmin() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/mccarthy_club');
    
    const adminEmail = 'admin@mccarthy.com';
    const adminPassword = 'admin123';
    
    // Check if admin already exists
    const existingAdmin = await Member.findOne({ email: adminEmail });
    if (existingAdmin) {
      console.log('Admin user already exists!');
      process.exit(0);
    }
    
    const passwordHash = await bcrypt.hash(adminPassword, 10);
    
    const admin = await Member.create({
      fullName: 'Admin User',
      email: adminEmail,
      department: 'Administration',
      year: 'Admin',
      bio: 'System Administrator',
      rollNo: 'ADMIN001',
      passwordHash: passwordHash,
      isAdmin: true
    });
    
    console.log('Admin user created successfully!');
    console.log('Email:', adminEmail);
    console.log('Password:', adminPassword);
    console.log('Roll No:', admin.rollNo);
    
  } catch (err) {
    console.error('Error creating admin:', err);
  } finally {
    await mongoose.disconnect();
    process.exit(0);
  }
}

createAdmin();

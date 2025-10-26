require('dotenv').config();
const mongoose = require('mongoose');
const Admin = require('./models/Admin');

mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('Connected to MongoDB'))
.catch((err) => console.error('Could not connect to MongoDB', err));

async function createAdmin() {
  // Clear existing admin first
  await Admin.deleteOne({ email: "admin@meditrack.com" });
  
  // Create new admin with known credentials
  const admin = new Admin({
    firstName: "Super",
    lastName: "Admin",
    email: "admin@meditrack.com",
    password: "Admin@123",
    role: "admin"
  });

  try {
    await admin.save();
    console.log('=====================================');
    console.log('Admin created successfully!');
    console.log('=====================================');
    console.log('Login Credentials:');
    console.log('Email: admin@meditrack.com');
    console.log('Password: Admin@123');
    console.log('Role: admin');
    console.log('=====================================');
  } catch (error) {
    console.error('Error creating admin:', error);
  } finally {
    mongoose.connection.close();
  }
}

createAdmin();

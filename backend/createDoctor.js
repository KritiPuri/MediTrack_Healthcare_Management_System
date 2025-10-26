require('dotenv').config();
const mongoose = require('mongoose');
const Doctor = require('./models/Doctor');

mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('Connected to MongoDB'))
.catch((err) => console.error('Could not connect to MongoDB', err));

async function createDoctor() {
  // EDIT THE DETAILS BELOW: Replace with actual doctor details
  const doctor = new Doctor({
    firstName: "John",              // Doctor's first name
    lastName: "Smith",               // Doctor's last name
    email: "dr.smith@hospital.com",  // Doctor's email
    password: "doctor123",           // Doctor's password
    specialty: "Cardiology",         // Doctor's specialty
    licenseNumber: "MD12345",        // Medical license number
    phoneNumber: "555-0123",         // Phone number
    role: "doctor"                   // Keep this as "doctor"
  });

  try {
    await doctor.save();
    console.log('Doctor created successfully');
    console.log('Email:', doctor.email);
    console.log('Specialty:', doctor.specialty);
  } catch (error) {
    console.error('Error creating doctor:', error);
  } finally {
    mongoose.connection.close();
  }
}

createDoctor();

require('dotenv').config();
const mongoose = require('mongoose');
const Doctor = require('./models/Doctor');

mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('Connected to MongoDB'))
.catch((err) => console.error('Could not connect to MongoDB', err));

async function createMultipleDoctors() {
  const doctors = [
    {
      firstName: "John",
      lastName: "Smith",
      email: "dr.smith@meditrack.com",
      password: "Doctor@123",
      specialty: "Cardiology",
      licenseNumber: "MD12345",
      phoneNumber: "555-0123",
      role: "doctor"
    },
    {
      firstName: "Sarah",
      lastName: "Johnson",
      email: "dr.johnson@meditrack.com",
      password: "Doctor@123",
      specialty: "Pediatrics",
      licenseNumber: "MD12346",
      phoneNumber: "555-0124",
      role: "doctor"
    },
    {
      firstName: "Michael",
      lastName: "Brown",
      email: "dr.brown@meditrack.com",
      password: "Doctor@123",
      specialty: "Orthopedics",
      licenseNumber: "MD12347",
      phoneNumber: "555-0125",
      role: "doctor"
    },
    {
      firstName: "Emily",
      lastName: "Davis",
      email: "dr.davis@meditrack.com",
      password: "Doctor@123",
      specialty: "Dermatology",
      licenseNumber: "MD12348",
      phoneNumber: "555-0126",
      role: "doctor"
    }
  ];

  try {
    // Clear existing doctors
    await Doctor.deleteMany({ email: { $in: doctors.map(d => d.email) } });
    
    console.log('=====================================');
    console.log('Creating Doctors...');
    console.log('=====================================\n');
    
    for (const doctorData of doctors) {
      const doctor = new Doctor(doctorData);
      await doctor.save();
      console.log(`✓ Dr. ${doctor.firstName} ${doctor.lastName} - ${doctor.specialty}`);
      console.log(`  Email: ${doctor.email}`);
      console.log(`  Password: Doctor@123\n`);
    }
    
    console.log('=====================================');
    console.log('All doctors created successfully!');
    console.log('=====================================');
    console.log('\nLogin Credentials for All Doctors:');
    console.log('Password: Doctor@123');
    console.log('Role: Select "Doctor" in login page\n');
    console.log('Emails:');
    doctors.forEach(d => console.log(`  - ${d.email} (${d.specialty})`));
    console.log('=====================================');
  } catch (error) {
    console.error('Error creating doctors:', error);
  } finally {
    mongoose.connection.close();
  }
}

createMultipleDoctors();

require('dotenv').config();
const mongoose = require('mongoose');
const Doctor = require('./models/Doctor');

mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('Connected to MongoDB'))
.catch((err) => console.error('Could not connect to MongoDB', err));

async function clearDoctors() {
  try {
    await Doctor.deleteMany({});
    console.log('All doctors cleared successfully');
  } catch (error) {
    console.error('Error clearing doctors:', error);
  } finally {
    mongoose.connection.close();
  }
}

clearDoctors();

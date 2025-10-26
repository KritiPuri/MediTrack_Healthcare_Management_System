# MediTrack - Healthcare Management System

[![MongoDB](https://img.shields.io/badge/MongoDB-Database-green.svg)](https://www.mongodb.com/)
[![Express](https://img.shields.io/badge/Express-Framework-blue.svg)](https://expressjs.com/)
[![React](https://img.shields.io/badge/React-Library-61DAFB.svg)](https://reactjs.org/)
[![Node.js](https://img.shields.io/badge/Node.js-Environment-339933.svg)](https://nodejs.org/)

## Overview

MediTrack - Healthcare Management System is a comprehensive web application designed to streamline hospital operations, manage patient records, and enhance the overall efficiency of healthcare services. Built in 2025, this modern application utilizes React for the frontend and Node.js with Express for the backend, along with MongoDB for secure data storage.

## Table of Contents

- [Features](#features)
- [Technologies Used](#technologies-used)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [Default Login Credentials](#default-login-credentials)
- [Project Structure](#project-structure)
- [Available Scripts](#available-scripts)
- [Screenshots](#screenshots)
- [Contributing](#contributing)
- [License](#license)

## Features

- **Multi-Role Authentication** - Separate dashboards for patients, doctors, and admins
- **Patient Management** - Comprehensive patient records and medical history
- **Appointment Scheduling** - Easy booking with real-time availability
- **Doctor Management** - Doctor profiles, schedules, and specializations
- **Prescription Management** - Digital prescription creation and tracking
- **Admin Dashboard** - Complete oversight of hospital operations
- **Responsive Design** - Works seamlessly on mobile and desktop devices
- **Secure Authentication** - JWT-based authentication with role-based access control

## Technologies Used

- **Frontend:**
  - React
  - React Router
  - Tailwind CSS
  - Lucide Icons
  - Axios for API calls

- **Backend:**
  - Node.js
  - Express
  - MongoDB
  - Mongoose
  - JWT for authentication
  - dotenv for environment variable management

## Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v14 or higher) - [Download](https://nodejs.org/)
- **MongoDB** (local installation or MongoDB Atlas account) - [Download](https://www.mongodb.com/try/download/community) or [Atlas](https://www.mongodb.com/cloud/atlas/register)
- **Git** (optional, for cloning the repository)

### Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/MKPTechnicals/Hospital-Management-System-MERN.git
   cd Hospital-Management-System-MERN-main
   ```

2. **Install Backend Dependencies:**

   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies:**

   ```bash
   cd ../frontend
   npm install
   ```

4. **Configure MongoDB Connection:**

   Edit the `/backend/.env` file and configure your MongoDB connection:

   **For MongoDB Atlas (Cloud - Recommended):**
   ```env
   MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/hospital_management?retryWrites=true&w=majority
   PORT=5000
   JWT_SECRET=your_jwt_secret_key_here_change_in_production
   ```

   **For Local MongoDB:**
   ```env
   MONGODB_URI=mongodb://localhost:27017/hospital_management
   PORT=5000
   JWT_SECRET=your_jwt_secret_key_here_change_in_production
   ```

5. **Create Admin Account:**

   Run the admin creation script:
  
   ```bash
   cd backend
   node createAdmin.js
   ```

   This will create an admin account with the credentials shown in the [Default Login Credentials](#default-login-credentials) section.

6. **Create Sample Doctors:**

   Run the doctor creation script to add sample doctors:
  
   ```bash
   node createMoreDoctors.js
   ```

   This will create 4 doctors with different specialties.

### Running the Application

1. **Start the Backend Server** (in a terminal):

   ```bash
   cd backend
   node server.js
   ```
   
   You should see:
   ```
   Server is running on port 5000
   Connected to MongoDB
   ```

2. **Start the Frontend Application** (in a new terminal):

   ```bash
   cd frontend
   npm start
   ```
   
   The application will automatically open in your browser at `http://localhost:3000`

**Note:** Both terminals must remain open and running for the application to work properly.

---

## Default Login Credentials

After running the setup scripts, you can use these credentials to login:

### 👨‍💼 Admin Account
- **Email:** `admin@meditrack.com`
- **Password:** `Admin@123`
- **Role:** Select "Admin" in login page

### 👨‍⚕️ Doctor Accounts

All doctors use the same password: `Doctor@123`

| Name | Email | Specialty |
|------|-------|-----------|
| Dr. John Smith | dr.smith@meditrack.com | Cardiology |
| Dr. Sarah Johnson | dr.johnson@meditrack.com | Pediatrics |
| Dr. Michael Brown | dr.brown@meditrack.com | Orthopedics |
| Dr. Emily Davis | dr.davis@meditrack.com | Dermatology |

**To login as a doctor:**
- **Password:** `Doctor@123`
- **Role:** Select "Doctor" in login page

### 👤 Patient Account
- Patients must sign up through the signup page
- After signup, use the registered email and password to login
- **Role:** Select "Patient" in login page

## Available Scripts

### Backend Scripts

- `node server.js` - Start the backend server
- `node createAdmin.js` - Create admin account
- `node createMoreDoctors.js` - Create sample doctors
- `node clearDoctors.js` - Clear all doctors from database

### Frontend Scripts

In the frontend directory, you can run:

- `npm start` - Runs the app in development mode at `http://localhost:3000`
- `npm test` - Launches the test runner
- `npm run build` - Builds the app for production to the `build` folder
- `npm run eject` - Ejects from Create React App (one-way operation)

---

## Screenshots

![Screenshot 1](outputs/output1.png)
![Screenshot 2](outputs/output2.png)
![Screenshot 3](outputs/output3.png)
![Screenshot 4](outputs/output4.png)
![Screenshot 5](outputs/output5.png)
![Screenshot 6](outputs/output6.png)
![Screenshot 7](outputs/output7.png)
![Screenshot 8](outputs/output8.png)
![Screenshot 9](outputs/output9.png)
![Screenshot 10](outputs/output10.png)

---

## API Endpoints

### Authentication
- `POST /api/signup` - Register new patient
- `POST /api/login` - Login (all roles)

### Patient Endpoints
- `GET /api/patient/profile` - Get patient profile
- `PUT /api/patient/profile` - Update patient profile
- `GET /api/patient/appointments` - Get patient appointments
- `POST /api/patient/book-appointment` - Book new appointment
- `GET /api/patient/prescriptions` - Get patient prescriptions
- `GET /api/patient/care-team` - Get patient's care team
- `GET /api/patient/available-slots` - Get available appointment slots

### Doctor Endpoints
- `GET /api/doctor/profile` - Get doctor profile
- `PUT /api/doctor/profile` - Update doctor profile
- `GET /api/doctor/appointments` - Get doctor's appointments
- `GET /api/doctor/patients-with-appointments` - Get all patients
- `POST /api/doctor/schedule-appointment` - Schedule appointment for patient
- `POST /api/doctor/prescribe-medication` - Create prescription
- `GET /api/doctor/prescriptions` - Get all prescriptions
- `GET /api/doctor/all` - Get all doctors (public)

### Admin Endpoints
- `GET /api/admin/profile` - Get admin profile
- `GET /api/admin/stats` - Get system statistics
- Additional admin endpoints for system management

---

## Technologies Used

### Frontend
- **React** 18.3.1 - UI library
- **React Router DOM** 6.26.2 - Client-side routing
- **Tailwind CSS** 3.4.11 - Utility-first CSS framework
- **Lucide React** 0.429.0 - Icon library
- **Axios** (via fetch API) - HTTP client

### Backend
- **Node.js** - JavaScript runtime
- **Express** 4.19.2 - Web framework
- **MongoDB** 6.8.0 - Database
- **Mongoose** 8.6.2 - MongoDB object modeling
- **bcrypt** 5.1.1 - Password hashing
- **JSON Web Token** 9.0.2 - Authentication
- **CORS** 2.8.5 - Cross-origin resource sharing
- **dotenv** 16.4.5 - Environment variable management

---

## Security Features

- **Password Hashing** - All passwords are hashed using bcrypt
- **JWT Authentication** - Secure token-based authentication
- **Role-Based Access Control** - Different permissions for admin, doctor, and patient
- **Environment Variables** - Sensitive data stored in .env file
- **Input Validation** - Server-side and client-side validation
- **CORS Protection** - Controlled cross-origin requests

---

## Troubleshooting

### Cannot connect to MongoDB
- Verify your MongoDB connection string in `.env` file
- Ensure MongoDB service is running (if using local MongoDB)
- Check firewall settings for MongoDB Atlas

### Port already in use
- Kill the process using the port:
  ```bash
  # Windows
  netstat -ano | findstr :5000
  taskkill /PID <PID> /F
  
  # Linux/Mac
  lsof -i :5000
  kill -9 <PID>
  ```

### Login not working
- Ensure you've created admin/doctor accounts using the scripts
- Check that you're selecting the correct role in the login page
- Verify credentials match those shown in [Default Login Credentials](#default-login-credentials)

### Appointment time slots not showing
- Ensure a doctor is selected
- Ensure a date is selected
- Check that doctors exist in the database (run `createMoreDoctors.js`)

---

## Project Structure

```
MediTrack-Healthcare-Management-System/
├── backend/
│   ├── models/              # Database models (User, Doctor, Admin, Appointment, Prescription)
│   │   ├── Admin.js
│   │   ├── Appointment.js
│   │   ├── Doctor.js
│   │   ├── Prescription.js
│   │   └── User.js
│   ├── routes/              # API routes
│   │   ├── admin.js         # Admin-related endpoints
│   │   ├── doctor.js        # Doctor-related endpoints
│   │   ├── login.js         # Authentication endpoint
│   │   ├── patient.js       # Patient-related endpoints
│   │   └── signup.js        # User registration endpoint
│   ├── .env                 # Environment variables (MongoDB URI, JWT secret)
│   ├── server.js            # Backend entry point
│   ├── createAdmin.js       # Script to create admin account
│   ├── createDoctor.js      # Script to create single doctor
│   ├── createMoreDoctors.js # Script to create multiple doctors
│   ├── clearDoctors.js      # Script to clear all doctors
│   └── package.json         # Backend dependencies
├── frontend/
│   ├── public/              # Public assets
│   │   ├── index.html
│   │   └── manifest.json
│   ├── src/
│   │   ├── components/      # React components
│   │   │   ├── Admins.js    # Admin dashboard
│   │   │   ├── Doctors.js   # Doctor dashboard
│   │   │   ├── Home.js      # Landing page
│   │   │   ├── Login.js     # Login page
│   │   │   ├── Patient.js   # Patient dashboard
│   │   │   └── SignUp.js    # Signup page
│   │   ├── App.js           # Main app component with routing
│   │   ├── App.css          # Global styles
│   │   ├── index.js         # Frontend entry point
│   │   └── index.css        # Tailwind CSS imports
│   ├── tailwind.config.js   # Tailwind configuration
│   └── package.json         # Frontend dependencies
├── outputs/                 # Application screenshots
│   ├── output1.png
│   ├── output2.png
│   └── ...
└── README.md                # Project documentation
```

## Contributing

Contributions are welcome! Please feel free to submit a pull request or open an issue for any suggestions or improvements.

## License

© 2025 MediTrack - Healthcare Management System. All rights reserved.

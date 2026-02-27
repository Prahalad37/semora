require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const auth = require('./middleware/auth');

const app = express();
app.use(cors());
app.use(express.json());

// Auth routes (public)
const authRoutes = require('./routes/auth');
app.use('/api/auth', authRoutes);

// Department routes (protected)
const adminRoutes = require('./routes/admin');
const studentsRoutes = require('./routes/students');
const facultyRoutes = require('./routes/faculty');
const admissionsRoutes = require('./routes/admissions');
const attendanceRoutes = require('./routes/attendance');
const financeRoutes = require('./routes/finance');
const examsRoutes = require('./routes/exams');
const academicsRoutes = require('./routes/academics');
const libraryRoutes = require('./routes/library');
const hostelRoutes = require('./routes/hostel');
const transportRoutes = require('./routes/transport');
const reportsRoutes = require('./routes/reports');

app.use('/api/admin', auth, adminRoutes);
app.use('/api/students', auth, studentsRoutes);
app.use('/api/faculty', auth, facultyRoutes);
app.use('/api/admissions', auth, admissionsRoutes);
app.use('/api/attendance', auth, attendanceRoutes);
app.use('/api/finance', auth, financeRoutes);
app.use('/api/exams', auth, examsRoutes);
app.use('/api/academics', auth, academicsRoutes);
app.use('/api/library', auth, libraryRoutes);
app.use('/api/hostel', auth, hostelRoutes);
app.use('/api/transport', auth, transportRoutes);
app.use('/api/reports', auth, reportsRoutes);

const PORT = process.env.PORT || 5000;
const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/semora';

mongoose.connect(mongoUri).catch((err) => console.error('MongoDB connection error:', err));

// Local dev: listen when run directly. Vercel: export app for serverless.
if (require.main === module) {
  mongoose.connection.once('open', () => {
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  });
}

module.exports = app;

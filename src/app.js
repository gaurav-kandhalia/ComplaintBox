const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');
const complaintRoutes = require('./routes/complaint.routes');
const errorHandler = require('./middlewares/err.middleware');
const adminRoutes = require('./routes/admin.routes');
// const seedAdmin = require('./utils/seedAdmin');

// // Seed default admin user
// seedAdmin();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));




// API Routes
app.use('/api/v1/complaints', complaintRoutes);
app.use('/api/v1/admin', adminRoutes);


// Serve React Frontend (dist)
const frontendDistPath = path.join(__dirname, '../../frontend/dist');
app.use(express.static(frontendDistPath));

// Handle React Router routes (/submit, /admin, etc.)
// Handle React Router routes (/submit, /admin, etc.)
app.use((req, res) => {
  res.sendFile(path.join(frontendDistPath, 'index.html'));
});

// Global Error Handler
app.use(errorHandler);

module.exports = app;
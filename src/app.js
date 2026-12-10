const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const path = require('path');
const complaintRoutes = require('./routes/complaint.routes');
const errorHandler = require('./middlewares/err.middleware');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// API Routes
app.use('/api/v1/complaints', complaintRoutes);

// Serve React Frontend (dist)
const frontendDistPath = path.join(__dirname, '../../frontend/dist');
app.use(express.static(frontendDistPath));

// Handle React Router routes (/submit, /admin, etc.)
app.get('*', (req, res) => {
  res.sendFile(path.join(frontendDistPath, 'index.html'));
});

// Global Error Handler
app.use(errorHandler);

module.exports = app;
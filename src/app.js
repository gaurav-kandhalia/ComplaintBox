const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const complaintRoutes = require('./routes/complaint.routes');
// const errorHandler = require('./middlewares/error.middleware');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// Routes
app.use('/api/v1/complaints', complaintRoutes);

// Global Error Handler
// app.use(errorHandler);

module.exports = app;
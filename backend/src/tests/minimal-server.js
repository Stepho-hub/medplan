const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const morgan = require('morgan');
const cors = require('cors');
const helmet = require('helmet');
require('express-async-errors');

// Load environment variables
dotenv.config();

const app = express();

// Core middleware
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));
app.use(helmet({
  contentSecurityPolicy: false, // Disable for development
}));

// Debug logging
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
  next();
});

// Basic health check that doesn't need any setup
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date() });
});

// Simple error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    error: err.message || 'Internal server error',
    path: req.url
  });
});

const PORT = process.env.PORT || 4000;

// Start server without MongoDB for initial testing
app.listen(PORT, () => {
  console.log(`Debug server listening on port ${PORT}`);
}).on('error', (error) => {
  console.error('Failed to start server:', error);
  process.exit(1);
});
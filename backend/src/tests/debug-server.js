const express = require('express');
const dotenv = require('dotenv');
const morgan = require('morgan');

// Load environment variables
dotenv.config();

const app = express();

// Logging middleware
app.use(morgan('dev'));

// Basic error handler
app.use((err, req, res, next) => {
  console.error('Error:', err);
  res.status(500).json({
    error: err.message || 'Internal server error',
    path: req.path
  });
});

// Test endpoints
app.get('/api/test', (req, res) => {
  res.json({ message: 'Test endpoint working', time: new Date() });
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', time: new Date() });
});

// Start server
const PORT = 4001; // Use different port to avoid conflicts
app.listen(PORT, () => {
  console.log(`Test server running on port ${PORT}`);
}).on('error', (error) => {
  console.error('Failed to start server:', error);
});
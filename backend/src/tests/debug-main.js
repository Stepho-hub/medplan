const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const morgan = require('morgan');
const cors = require('cors');
const helmet = require('helmet');
require('express-async-errors');
const routes = require('../routes');

// Load environment variables
dotenv.config();

async function startServer() {
  const app = express();
  
  // Core middleware
  app.use(cors());
  app.use(express.json());
  app.use(morgan('dev'));
  app.use(helmet());

  // Debug logging
  app.use((req, res, next) => {
    console.log(`${new Date().toISOString()} ${req.method} ${req.path}`);
    next();
  });

  // API routes
  app.use('/api', routes);

  // Root route
  app.get('/', (req, res) => res.json({ message: 'MedPlan backend running' }));

  // Error handling
  app.use((err, req, res, next) => {
    console.error('Unhandled error:', err);
    res.status(500).json({
      error: err.message || 'Internal server error',
      path: req.path
    });
  });

  const PORT = process.env.PORT || 4000;
  const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/medplan';

  try {
    // Connect to MongoDB
    await mongoose.connect(MONGO_URI);
    console.log('Connected to MongoDB');

    // Start server
    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    }).on('error', (error) => {
      console.error('Failed to start server:', error);
      process.exit(1);
    });
  } catch (error) {
    console.error('Failed to start:', error);
    process.exit(1);
  }
}

startServer();
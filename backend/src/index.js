const express = require('express');
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const morgan = require('morgan');
const cors = require('cors');
const helmet = require('helmet');
require('express-async-errors');
const routes = require('./routes');

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev')); // to change when i will deploy for commercial use
app.use(helmet());

// API routes
app.use('/api', routes);

app.get('/', (req, res) => res.send('MedPlan backend'));

const PORT = process.env.PORT || 4000;

/**
 * Start the server.
 *
 * If SKIP_DB=true is set in the environment, the server will start in a degraded
 * mode without attempting to connect to MongoDB. This makes local/dev builds and
 * smoke checks possible when a MongoDB instance isn't available.
 */
async function start() {
    const mongo = process.env.MONGO_URI || 'mongodb://localhost:27017/medplan';
    const skipDb = process.env.SKIP_DB === 'true';

    try {
        if (!skipDb) {
            await mongoose.connect(mongo);
            console.log('Connected to MongoDB');
        } else {
            console.warn('SKIP_DB=true — skipping MongoDB connection (degraded mode)');
        }
    } catch (err) {
        if (!skipDb) {
            console.error('Failed to connect to MongoDB:', err);
            process.exit(1);
        } else {
            console.warn('DB connection failed, continuing in degraded mode:', err.message);
        }
    }

    app.listen(PORT, () => console.log(`Server listening on ${PORT}`));
}

start();

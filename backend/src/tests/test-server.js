const express = require('express');
const dotenv = require('dotenv');
require('express-async-errors');

dotenv.config();

const app = express();

// Minimal test server
app.get('/api/test', (req, res) => {
    res.json({ status: 'ok', time: new Date() });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
    console.log(`Test server running on port ${PORT}`);
});
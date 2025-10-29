const express = require('express');
const router = express.Router();
const auth = require('./auth');
const health = require('./health');
const appointments = require('./appointments');
const payments = require('./payments');

router.use('/auth', auth);
router.use('/health', health);
router.use('/appointments', appointments);
router.use('/payments', payments);

module.exports = router;
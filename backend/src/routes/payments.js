const express = require('express');
const router = express.Router();
const Payment = require('../models/payment');
const Appointment = require('../models/appointment');
const { verifyAuth, validateClerkHeaders } = require('../middleware/auth');

// Initiate M-Pesa payment
router.post('/mpesa/stkpush', verifyAuth, async (req, res) => {
    const { appointmentId, phone } = req.body;

    const appointment = await Appointment.findOne({
        _id: appointmentId,
        patientId: req.user.id
    });

    if (!appointment) {
        return res.status(404).json({ message: 'Appointment not found' });
    }

    // Create payment record
    const payment = new Payment({
        appointmentId: appointment._id,
        userId: req.user.id,
        amount: appointment.paymentAmount,
        provider: 'mpesa',
        status: 'pending'
    });

    await payment.save();

    // TODO: Integrate actual M-Pesa STK Push
    // For now, simulate a pending payment
    res.json({
        message: 'Payment initiated',
        paymentId: payment._id,
        checkoutRequestId: 'ws_CO_123456789'
    });
});

// M-Pesa callback webhook
router.post('/webhook/mpesa', async (req, res) => {
    // TODO: Validate M-Pesa callback signature
    const { Body: { stkCallback: { CheckoutRequestID, ResultCode } } } = req.body;

    // Find payment by checkoutRequestId (stored in metadata)
    const payment = await Payment.findOne({
        'metadata.checkoutRequestId': CheckoutRequestID
    });

    if (!payment) {
        return res.status(404).json({ message: 'Payment not found' });
    }

    // Update payment status
    payment.status = ResultCode === 0 ? 'completed' : 'failed';
    payment.providerResponse = req.body;
    await payment.save();

    // If payment successful, update appointment
    if (payment.status === 'completed') {
        await Appointment.findByIdAndUpdate(payment.appointmentId, {
            paymentStatus: 'paid',
            status: 'confirmed'
        });
    }

    res.json({ message: 'Webhook processed' });
});

// Get payment status
router.get('/:id', verifyAuth, async (req, res) => {
    const payment = await Payment.findOne({
        _id: req.params.id,
        userId: req.user.id
    });

    if (!payment) {
        return res.status(404).json({ message: 'Payment not found' });
    }

    res.json(payment);
});

module.exports = router;
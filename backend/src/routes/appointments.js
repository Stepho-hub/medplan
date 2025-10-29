const express = require('express');
const router = express.Router();
const Appointment = require('../models/appointment');
const Clinic = require('../models/clinic');
const { verifyAuth, validateClerkHeaders } = require('../middleware/auth');

// Get available slots for a clinic
router.get('/slots/:clinicId', validateClerkHeaders, async (req, res) => {
    const { clinicId } = req.params;
    const { date } = req.query;

    const clinic = await Clinic.findById(clinicId);
    if (!clinic) return res.status(404).json({ message: 'Clinic not found' });

    // Get business hours for the requested date
    const requestDate = new Date(date);
    const dayOfWeek = requestDate.getDay();
    const hours = clinic.businessHours.find(h => h.day === dayOfWeek);

    if (!hours) return res.json({ slots: [] });

    // Get booked appointments for that day
    const startOfDay = new Date(date);
    startOfDay.setHours(0, 0, 0, 0);
    const endOfDay = new Date(date);
    endOfDay.setHours(23, 59, 59, 999);

    const bookedSlots = await Appointment.find({
        clinicId,
        startTime: { $gte: startOfDay, $lte: endOfDay },
        status: { $nin: ['cancelled'] }
    }).select('startTime endTime practitionerId');

    // Return available slots
    res.json({
        businessHours: hours,
        bookedSlots: bookedSlots.map(slot => ({
            start: slot.startTime,
            end: slot.endTime,
            practitionerId: slot.practitionerId
        }))
    });
});

// Book an appointment
router.post('/', verifyAuth, async (req, res) => {
    const { clinicId, practitionerId, serviceId, startTime, endTime } = req.body;

    // Validate clinic and practitioner
    const clinic = await Clinic.findById(clinicId);
    if (!clinic) return res.status(404).json({ message: 'Clinic not found' });

    if (!clinic.practitioners.includes(practitionerId)) {
        return res.status(400).json({ message: 'Invalid practitioner for this clinic' });
    }

    // Check for double booking
    const existing = await Appointment.findOne({
        practitionerId,
        status: { $ne: 'cancelled' },
        $or: [
            {
                startTime: { $lt: new Date(endTime) },
                endTime: { $gt: new Date(startTime) }
            }
        ]
    });

    if (existing) {
        return res.status(409).json({ message: 'Time slot is no longer available' });
    }

    // Create appointment
    const appointment = new Appointment({
        patientId: req.user.id,
        clinicId,
        practitionerId,
        serviceId,
        startTime,
        endTime,
        paymentAmount: clinic.services.id(serviceId).priceKES
    });

    await appointment.save();
    res.status(201).json(appointment);
});

// Get user's appointments
router.get('/my', verifyAuth, async (req, res) => {
    const appointments = await Appointment.find({ patientId: req.user.id })
        .sort('-startTime')
        .populate('clinicId', 'name address')
        .populate('practitionerId', 'name');

    res.json(appointments);
});

// Cancel appointment
router.post('/:id/cancel', verifyAuth, async (req, res) => {
    const appointment = await Appointment.findOne({
        _id: req.params.id,
        patientId: req.user.id
    });

    if (!appointment) {
        return res.status(404).json({ message: 'Appointment not found' });
    }

    if (appointment.status !== 'pending' && appointment.status !== 'confirmed') {
        return res.status(400).json({ message: 'Cannot cancel this appointment' });
    }

    appointment.status = 'cancelled';
    await appointment.save();

    res.json(appointment);
});

module.exports = router;
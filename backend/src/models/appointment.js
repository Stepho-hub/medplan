const mongoose = require('mongoose');
const { Schema } = mongoose;

const AppointmentSchema = new Schema({
    patientId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    clinicId: { type: Schema.Types.ObjectId, ref: 'Clinic', required: true },
    practitionerId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    serviceId: { type: Schema.Types.ObjectId, required: true },
    startTime: { type: Date, required: true },
    endTime: { type: Date, required: true },
    status: {
        type: String,
        enum: ['pending', 'confirmed', 'completed', 'cancelled', 'missed'],
        default: 'pending'
    },
    paymentStatus: {
        type: String,
        enum: ['pending', 'paid', 'failed', 'refunded'],
        default: 'pending'
    },
    paymentAmount: { type: Number, required: true },
    paymentId: { type: Schema.Types.ObjectId, ref: 'Payment' },
    notes: String,
    remindersSent: [{
        type: { type: String, enum: ['sms', 'email'] },
        sentAt: Date,
        status: String
    }]
}, { timestamps: true });

// Ensure no double bookings for practitioner
AppointmentSchema.index({ practitionerId: 1, startTime: 1, endTime: 1 });

// Quick lookup by status
AppointmentSchema.index({ status: 1, startTime: 1 });

module.exports = mongoose.model('Appointment', AppointmentSchema);
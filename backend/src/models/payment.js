const mongoose = require('mongoose');
const { Schema } = mongoose;

const PaymentSchema = new Schema({
    appointmentId: { type: Schema.Types.ObjectId, ref: 'Appointment', required: true },
    userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
    amount: { type: Number, required: true },
    currency: { type: String, default: 'KES' },
    provider: {
        type: String,
        enum: ['mpesa', 'intasend', 'card'],
        required: true
    },
    status: {
        type: String,
        enum: ['pending', 'processing', 'completed', 'failed', 'refunded'],
        default: 'pending'
    },
    providerReference: String,
    providerResponse: Schema.Types.Mixed,
    metadata: Schema.Types.Mixed
}, { timestamps: true });

// Index for quick lookups
PaymentSchema.index({ appointmentId: 1 });
PaymentSchema.index({ userId: 1, status: 1 });
PaymentSchema.index({ providerReference: 1 }, { sparse: true });

module.exports = mongoose.model('Payment', PaymentSchema);
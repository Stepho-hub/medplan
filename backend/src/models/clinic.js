const mongoose = require('mongoose');
const { Schema } = mongoose;

const ClinicSchema = new Schema({
    name: { type: String, required: true },
    address: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, required: true },
    services: [{
        name: { type: String, required: true },
        priceKES: { type: Number, required: true },
        durationMinutes: { type: Number, required: true }
    }],
    practitioners: [{ type: Schema.Types.ObjectId, ref: 'User' }],
    businessHours: [{
        day: { type: Number, required: true }, // 0-6 (Sunday-Saturday)
        start: { type: String, required: true }, // HH:mm format
        end: { type: String, required: true }
    }],
    ratings: [{
        userId: { type: Schema.Types.ObjectId, ref: 'User' },
        rating: { type: Number, min: 1, max: 5 },
        comment: String,
        date: { type: Date, default: Date.now }
    }],
    ratingAvg: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model('Clinic', ClinicSchema);
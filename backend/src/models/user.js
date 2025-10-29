const mongoose = require('mongoose');
const { Schema } = mongoose;

const UserSchema = new Schema(
    {
        clerkId: { type: String, index: true, unique: true, sparse: true },
        email: { type: String, index: true, sparse: true },
        name: { type: String },
        phone: { type: String },
        role: { type: String, enum: ['patient', 'clinic', 'admin'], default: 'patient' },
        profileComplete: { type: Boolean, default: false }
    },
    { timestamps: true }
);

module.exports = mongoose.model('User', UserSchema);

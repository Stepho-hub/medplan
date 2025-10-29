const mongoose = require('mongoose');
const Clinic = require('../models/clinic');
require('dotenv').config();

async function seedClinic() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log('Connected to MongoDB');

        const clinic = new Clinic({
            name: 'Test Clinic',
            address: 'Test Address, Nairobi',
            phone: '+254700000000',
            email: 'clinic@test.com',
            services: [
                {
                    name: 'General Consultation',
                    priceKES: 1000,
                    durationMinutes: 30
                },
                {
                    name: 'Dental Check',
                    priceKES: 2000,
                    durationMinutes: 45
                }
            ],
            practitioners: [], // Will be populated with actual user IDs later
            businessHours: [
                { day: 1, start: '09:00', end: '17:00' }, // Monday
                { day: 2, start: '09:00', end: '17:00' }, // Tuesday
                { day: 3, start: '09:00', end: '17:00' }, // Wednesday
                { day: 4, start: '09:00', end: '17:00' }, // Thursday
                { day: 5, start: '09:00', end: '17:00' }  // Friday
            ]
        });

        await clinic.save();
        console.log('Test clinic created with ID:', clinic._id);

        mongoose.disconnect();
    } catch (error) {
        console.error('Error seeding clinic:', error);
        process.exit(1);
    }
}

seedClinic();
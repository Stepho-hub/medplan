const express = require('express');
const router = express.Router();
const User = require('../models/user');
const { validateClerkHeaders } = require('../middleware/auth');

// Handle Clerk user sync - create/update local user record
router.post('/sync', validateClerkHeaders, async (req, res) => {
    try {
        const { clerkId, email, name, phone } = req.clerkUser;

        let user = await User.findOne({ clerkId });
        if (!user) {
            user = new User({ clerkId, email, name, phone });
            await user.save();
        } else {
            // Update user data if new info available from Clerk
            if (email) user.email = email;
            if (name) user.name = name;
            if (phone) user.phone = phone;
            await user.save();
        }

        res.json({ user });
    } catch (error) {
        console.error('Auth sync error:', error);
        res.status(500).json({ message: 'Error syncing user data' });
    }
});

// Return user profile if exists
router.get('/me', validateClerkHeaders, async (req, res) => {
    try {
        const user = await User.findOne({ clerkId: req.clerkUser.clerkId });
        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }
        res.json({ user });
    } catch (error) {
        console.error('Profile fetch error:', error);
        res.status(500).json({ message: 'Error fetching profile' });
    }
});

// Remove deprecated endpoints
router.all(['/register', '/login'], (req, res) => {
    res.status(501).json({
        message: 'Use Clerk for authentication. Call /auth/sync after successful sign-in.',
        docs: 'https://clerk.com/docs'
    });
});

module.exports = router;
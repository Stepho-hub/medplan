const User = require('../models/user');

// Validate Clerk headers and attach user info to request
async function validateClerkHeaders(req, res, next) {
    const clerkUserId = req.headers['x-clerk-user-id'];
    const clerkEmail = req.headers['x-clerk-user-email'];
    const clerkName = req.headers['x-clerk-user-name'];
    const clerkPhone = req.headers['x-clerk-user-phone'];

    if (!clerkUserId) {
        return res.status(401).json({ message: 'Missing Clerk auth (x-clerk-user-id)' });
    }

    // Add Clerk user info to request for downstream use
    req.clerkUser = {
        clerkId: clerkUserId,
        email: clerkEmail,
        name: clerkName,
        phone: clerkPhone
    };

    next();
}

// For protected routes that require a local user record
async function verifyAuth(req, res, next) {
    const clerkUserId = req.headers['x-clerk-user-id'];
    if (!clerkUserId) {
        return res.status(401).json({ message: 'Missing Clerk auth (x-clerk-user-id)' });
    }

    const user = await User.findOne({ clerkId: clerkUserId });
    if (!user) {
        return res.status(403).json({
            message: 'User not synced. Call /auth/sync first.',
            code: 'USER_NOT_SYNCED'
        });
    }

    req.user = { id: user._id.toString(), clerkId: clerkUserId };
    next();
}

module.exports = {
    verifyAuth,
    validateClerkHeaders
};
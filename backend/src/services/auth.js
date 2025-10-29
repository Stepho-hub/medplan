// JWT helper removed - using Clerk for authentication.
// Keep placeholders to avoid import errors in code that still references this module.

function signJwt() {
    throw new Error('signJwt is deprecated. Use Clerk for authentication.');
}

function verifyJwt() {
    throw new Error('verifyJwt is deprecated. Use Clerk for authentication.');
}

module.exports = {
    signJwt,
    verifyJwt
};
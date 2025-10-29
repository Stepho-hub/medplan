module.exports = {
    presets: [
        '@babel/preset-env', // Handles modern JS features (like import/export)
        ['@babel/preset-react', { runtime: 'automatic' }] // Handles JSX
    ]
};
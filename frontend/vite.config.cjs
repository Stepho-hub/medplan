const { defineConfig } = require('vite');

// Minimal CommonJS Vite config — avoid ESM-only plugins to keep Node-side files CJS.
module.exports = defineConfig({
    plugins: [],
    server: {
        port: 3000,
        proxy: {
            '/api': 'http://localhost:4000'
        }
    }
});

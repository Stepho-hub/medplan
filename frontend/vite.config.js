const { defineConfig } = require('vite');

// CommonJS Vite config — do not use ESM-only plugins here for CJS compatibility.
module.exports = defineConfig({
    plugins: [],
    server: {
        port: 3000,
        proxy: {
            '/api': 'http://localhost:4000'
        }
    }
});
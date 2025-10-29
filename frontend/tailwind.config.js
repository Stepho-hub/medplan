/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        './index.html',
        './src/**/*.{js,jsx,ts,tsx,css}',
        // include clerk package templates if they inject utility classes
        './node_modules/@clerk/**/*.{js,jsx,ts,tsx,html}'
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    50: '#f0f9ff',
                    100: '#e0f2fe',
                    500: '#0ea5e9',
                    600: '#0284c7',
                    700: '#0369a1'
                }
            }
        }
    },
    safelist: [
        'antialiased',
        'font-bold',
        'tracking-tight'
    ],
    plugins: []
};
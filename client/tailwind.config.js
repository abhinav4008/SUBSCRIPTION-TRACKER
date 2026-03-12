/** @type {import('tailwindcss').Config} */
export default {
    content: ['./index.html', './src/**/*.{js,jsx}'],
    theme: {
        extend: {
            boxShadow: {
                soft: '0 20px 60px -20px rgba(15, 23, 42, 0.25)',
            },
            colors: {
                brand: {
                    50: '#f2fbf7',
                    100: '#dcf5ea',
                    500: '#1fa971',
                    600: '#17845a',
                    700: '#14684a',
                },
                ink: '#112031',
                mist: '#f6f8fb',
            },
        },
    },
    plugins: [],
};

/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#3b82f6', // blue-500
                    foreground: '#ffffff',
                },
                secondary: {
                    DEFAULT: '#1665f9ff', // 
                    foreground: '#ffffff',
                },
                accent: {
                    DEFAULT: '#10b981', // green-500
                    foreground: '#ffffff',
                },
                background: '#f8f9fa',
            }
        },
    },
    plugins: [],
}

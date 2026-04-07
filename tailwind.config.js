/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                cinema: {
                    dark: '#0a0a0f',
                    card: '#13131a',
                    border: '#1e1e2e',
                    gold: '#f5c518',
                    orange: '#e8780c',
                    red: '#e50914',
                    muted: '#9ca3af',
                }
            },
            fontFamily: {
                sans: ['Inter', 'system-ui', 'sans-serif'],
            }
        },
    },
    plugins: [],
}

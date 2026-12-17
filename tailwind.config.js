/** @type {import('tailwindcss').Config} */
module.exports = {
  // 1. Mengaktifkan fitur Dark Mode berbasis class selector sesuai arahan dosen
  darkMode: 'class',
  
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      gridTemplateColumns: {
        '13': 'repeat(13, minmax(0, 1fr))',
      },
      colors: {
        // Mendaftarkan warna kustom agar ProductCard Anda tidak error warnanya
        brand: {
          DEFAULT: '#3b82f6',
          light: '#60a5fa',
          dark: '#1e3a8a',
        },
        accent: '#f59e0b',
      },
    },
  },
  plugins: [],
};

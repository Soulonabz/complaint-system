/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Background (Light Beige) - base background for all pages
        'light-beige': '#F0EBE7',
        // Primary Dark (Dark Slate/Blue-Gray) - navbar, headers, dark cards
        'primary-dark': '#30404C',
        'primary-dark-header': '#253340',
        // Accent Brown - buttons, form backgrounds, table header
        'accent-brown': '#887460',
        'accent-brown-form': '#69503C',
        // Table row (lighter brown)
        'table-row': '#A08D75',
        // Status colors
        'status-resolved': '#4CAF50',
        'status-rejected': '#DC3545',
        'status-in-review': '#FFC107',
      },
      fontFamily: {
        sans: ['system-ui', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      boxShadow: {
        'card': '0 2px 8px rgba(0, 0, 0, 0.08)',
        'button': '0 2px 4px rgba(0, 0, 0, 0.15)',
      },
    },
  },
  plugins: [],
}

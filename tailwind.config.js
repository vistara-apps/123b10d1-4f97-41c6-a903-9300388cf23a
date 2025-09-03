/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        background: 'hsl(210, 36%, 96%)',
        foreground: 'hsl(210, 36%, 20%)',
        muted: 'hsl(210, 36%, 50%)',
        accent: 'hsl(160, 70%, 45%)',
        primary: 'hsl(210, 70%, 50%)',
        surface: 'hsl(0, 0%, 100%)',
        dark: {
          background: 'hsl(224, 71%, 4%)',
          surface: 'hsl(224, 71%, 8%)',
          foreground: 'hsl(213, 31%, 91%)',
          muted: 'hsl(215, 20%, 65%)',
        }
      },
      borderRadius: {
        'lg': '12px',
        'md': '8px',
        'sm': '4px',
      },
      spacing: {
        'sm': '4px',
        'md': '8px',
        'lg': '16px',
        'xl': '24px',
      },
      boxShadow: {
        'card': '0 4px 12px hsla(210, 36%, 20%, 0.08)',
      },
      animation: {
        'fade-in': 'fadeIn 0.2s ease-in-out',
        'slide-up': 'slideUp 0.4s ease-in-out',
      }
    },
  },
  plugins: [],
  darkMode: 'class',
}

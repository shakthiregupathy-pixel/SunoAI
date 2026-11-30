/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        // Deep electric-navy blues — dark background system.
        midnight: {
          DEFAULT: '#050B18',
          950: '#030712',
          900: '#060D1F',
          800: '#0A1428',
          700: '#0E1D3D',
          600: '#14294F',
          500: '#1B3A6F',
        },
        // Cool ice whites / blue-tinted neutrals — text and light surfaces.
        ice: {
          50: '#F4F8FD',
          100: '#E7F0FA',
          200: '#C9DCEF',
          300: '#9FC2E4',
          400: '#6FA3D4',
        },
        accent: {
          blue: '#2979FF',   // electric blue — primary
          teal: '#38BDF8',   // vivid sky blue — secondary accent
          cyan: '#6EE7FF',   // bright cyan highlight
          lime: '#6EE7FF',   // alias of cyan (legacy token name)
          green: '#2979FF',  // alias of blue (legacy token name)
          bud: '#6EE7FF',    // alias of cyan (legacy token name)
        },
      },
      fontFamily: {
        display: ['"Instrument Serif"', 'Georgia', 'serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif'],
      },
      letterSpacing: {
        tightest: '-0.045em',
        wider2: '0.28em',
      },
      animation: {
        'float-slow': 'floatY 7s ease-in-out infinite',
        'float-slower': 'floatY 11s ease-in-out infinite',
        marquee: 'marquee 34s linear infinite',
        shimmer: 'shimmer 5s linear infinite',
        'pulse-ring': 'pulseRing 3.2s cubic-bezier(0.22,1,0.36,1) infinite',
      },
      keyframes: {
        floatY: {
          '0%,100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-16px)' },
        },
        marquee: {
          '0%': { transform: 'translateX(0%)' },
          '100%': { transform: 'translateX(-50%)' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% center' },
          '100%': { backgroundPosition: '200% center' },
        },
        pulseRing: {
          '0%': { transform: 'scale(0.85)', opacity: '0.7' },
          '100%': { transform: 'scale(1.9)', opacity: '0' },
        },
      },
    },
  },
  plugins: [],
};

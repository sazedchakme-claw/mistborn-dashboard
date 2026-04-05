import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        ash: {
          50: '#f5f5f6',
          100: '#e6e6e8',
          200: '#cfd0d4',
          300: '#adafb5',
          400: '#84868f',
          500: '#696b74',
          600: '#5a5b63',
          700: '#4c4d53',
          800: '#434348',
          900: '#3b3b3f',
          950: '#1a1a1d',
        },
        mist: {
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
        },
        allomancy: {
          green: '#22c55e',
          yellow: '#eab308',
          red: '#ef4444',
          blue: '#3b82f6',
        },
      },
    },
  },
  plugins: [],
}
export default config

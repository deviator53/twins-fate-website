import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        navy: '#0b1b33',
        blue: {
          DEFAULT: '#0b4ea2',
          dark: '#093f84',
        },
        sky: {
          DEFAULT: '#7cc8f5',
          dark: '#5db6ea',
          bg: '#eaf4fc',
        },
        card: '#f6f9fc',
        line: '#e3ebf3',
        muted: '#6b7a8c',
      },
      fontFamily: {
        sans: ['Poppins', 'system-ui', '-apple-system', 'Segoe UI', 'Roboto', 'sans-serif'],
      },
      borderRadius: {
        card: '18px',
      },
    },
  },
  plugins: [],
}

export default config

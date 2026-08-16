import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        cream: {
          50: '#fdfbf7',
          100: '#faf6f0',
          200: '#f5f1e8',
          300: '#ede7db',
          400: '#e3dac9',
          500: '#d4c8b3',
          600: '#c4b69d',
          700: '#a89578',
          800: '#8c7a5e',
          900: '#6f6048',
        },
        sage: {
          50: '#f7f9f7',
          100: '#eff3ef',
          200: '#dfe8df',
          300: '#c8ddc8',
          400: '#a8c9a8',
          500: '#88b388',
          600: '#6b9b6b',
          700: '#558055',
          800: '#446644',
          900: '#354f35',
        },
        lavender: {
          50: '#f9f7fb',
          100: '#f3eff7',
          200: '#e8dff0',
          300: '#dcc8e8',
          400: '#caa8dc',
          500: '#b388cc',
          600: '#9b6bb8',
          700: '#80559a',
          800: '#66447c',
          900: '#4f3560',
        },
        peach: {
          50: '#fef8f5',
          100: '#fdf1ea',
          200: '#fbe3d5',
          300: '#f8d0b8',
          400: '#f4b894',
          500: '#ef9d6f',
          600: '#e8824c',
          700: '#d4693a',
          800: '#b0552f',
          900: '#8c4426',
        },
        sky: {
          50: '#f7f9fb',
          100: '#eff3f7',
          200: '#dfe8f0',
          300: '#c8dce8',
          400: '#a8c9dc',
          500: '#88b3cc',
          600: '#6b9bb8',
          700: '#55809a',
          800: '#44667c',
          900: '#354f60',
        },
      },
      fontFamily: {
        sans: ['var(--font-geist-sans)'],
        serif: ['Georgia', 'Cambria', 'Times New Roman', 'Times', 'serif'],
        mono: ['var(--font-geist-mono)'],
      },
      fontSize: {
        '4xl': ['2.5rem', { lineHeight: '1.2', letterSpacing: '-0.02em' }],
        '5xl': ['3rem', { lineHeight: '1.1', letterSpacing: '-0.02em' }],
        '6xl': ['3.75rem', { lineHeight: '1', letterSpacing: '-0.03em' }],
      },
    },
  },
  plugins: [],
}

export default config

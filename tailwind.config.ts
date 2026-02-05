import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        prompt: 'var(--font-prompt)',
      },
      colors: {
        neon: {
          pink: '#cc0058',
          cyan: '#00c4cc',
          purple: '#8f2bc2',
          green: '#2ecc11',
          yellow: '#ccca01',
          orange: '#ff6600',
          blue: '#0066ff',
        },
      },
      animation: {
        'neon-pulse': 'neon-pulse 2s ease-in-out infinite',
        'neon-flicker': 'neon-flicker 3s linear infinite',
        'glow-pulse-pink': 'glow-pulse-pink 2s ease-in-out infinite',
        'glow-pulse-cyan': 'glow-pulse-cyan 2s ease-in-out infinite',
        'glow-pulse-purple': 'glow-pulse-purple 2s ease-in-out infinite',
        'glow-pulse-green': 'glow-pulse-green 2s ease-in-out infinite',
        'rainbow-border': 'rainbow-border 6s linear infinite',
      },
      boxShadow: {
        'neon-pink': '0 0 2px #cc0058, 0 0 4px #cc0058, 0 0 8px #cc0058, 0 0 16px #cc0058',
        'neon-cyan': '0 0 2px #00c4cc, 0 0 4px #00c4cc, 0 0 8px #00c4cc, 0 0 16px #00c4cc',
        'neon-purple': '0 0 2px #8f2bc2, 0 0 4px #8f2bc2, 0 0 8px #8f2bc2, 0 0 16px #8f2bc2',
        'neon-green': '0 0 2px #2ecc11, 0 0 4px #2ecc11, 0 0 8px #2ecc11, 0 0 16px #2ecc11',
      },
    },
  },
  plugins: [],
}

export default config

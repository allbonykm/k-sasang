import type { Config } from 'tailwindcss'

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // 한지 느낌의 배경색
        'hanji': '#F9F8F6',
        // 먹색 계열
        'ink': {
          DEFAULT: '#2C2C2C',
          light: '#4A4A4A',
        },
        // 한방 약재 색상
        'herb': {
          brown: '#8B6F47',
          gold: '#D4AF37',
        }
      },
      fontFamily: {
        // 나중에 추가할 한글 폰트
        'pretendard': ['Pretendard', 'sans-serif'],
        'serif': ['serif'],
      },
    },
  },
  plugins: [],
}

export default config

/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ['./src/**/*.{js,jsx,ts,tsx}'],
  theme: {
    extend: {
      colors: {
        primary: '#4880EE',
        'primary-hover': '#3366CC',
        secondary: '#E84118',
        gray: '#DADADA',
        lightGray: '#F2F4F6',
        'lightGray-hover': '#E5E5E5',
        'text-primary': '#353C49',
        'text-secondary': '#6D7582',
        'text-tertiary': '#8D94A0',
        white: '#ffffff',
        black: '#222222',
      },
      fontSize: {
        title1: ['24px', { lineHeight: '24px', fontWeight: '700' }],
        title2: ['22px', { lineHeight: '24px', fontWeight: '700' }],
        title3: ['18px', { lineHeight: '18px', fontWeight: '700' }],
        body1: ['20px', { lineHeight: '20px', fontWeight: '500' }],
        body2: ['14px', { lineHeight: '14px', fontWeight: '500' }],
        'body2-bold': ['14px', { lineHeight: '14px', fontWeight: '700' }],
        caption: ['16px', { lineHeight: '16px', fontWeight: '500' }],
        small: ['10px', { lineHeight: '10px', fontWeight: '500' }],
      },
    },
  },
  plugins: [
    function ({ addComponents }) {
      addComponents({
        '.pagination-primary': {
          '& .ant-pagination-item-active': {
            backgroundColor: '#ffffff',
            borderColor: '#4880EE',
            color: '#ffffff !important',
          },
          '& .ant-pagination-item-active .ant-pagination-item-link': {
            color: '#ffffff !important',
          },
          '& .ant-pagination-prev': {
            borderColor: '#4880EE',
            color: '#4880EE',
          },
          '& .ant-pagination-next': {
            borderColor: '#4880EE',
            color: '#4880EE',
          },
        },
      });
    },
  ],
  corePlugins: {
    preflight: false,
  },
};

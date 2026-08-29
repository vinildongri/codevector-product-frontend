/** @type {import('postcss-load-config').Config} */
const config = {
  plugins: {
    "@tailwindcss/postcss": {}, // <-- Updated package name here
    autoprefixer: {},
  },
};

export default config;
import { createRequire } from 'module';

var require = createRequire(import.meta.url);
var module = { exports: {} };

/** @type {import('tailwindcss').Config} */
export default {
  mode: "jit", // Force Just-in-Time mode
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
    "./*.{html,js}",
    "./ecom/**/*.{html,js}",
    "./blogs/**/*.{html,js}",
    "./forum/**/*.{html,js}",
    "./consultation/**/*.{html,js}",
    "./tracker/**/*.{html,js}",
    "./scripts/**/*.{html,js}",
  ],
  theme: {
    extend: {},
  },

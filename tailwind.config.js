/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {},
  },
  // We are adding the daisyUI config to set a custom theme
  plugins: [require("daisyui")],
  daisyui: {
    themes: [
      {
        light: {
          // This line is the most important part
          "primary": "#6B46C1", // A purple color similar to your design
          "primary-focus": "#5B34A1",
          "base-100": "#ffffff",
        },
      },
    ],
  },
}
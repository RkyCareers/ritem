import type { Config } from 'tailwindcss';

// Tailwind 4 — minimal config. Colours and theme tokens are defined
// in globals.css via @theme. This file is kept for shadcn compatibility.
const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
};

export default config;

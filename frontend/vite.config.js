import tailwindcss from 'tailwindcss';
import { defineConfig } from 'vite';

export default defineConfig({
  base: './',
  css: {
    postcss: {
      plugins: [tailwindcss({
        content: ['./index.html', './src/**/*.js'],
        theme: {
          extend: {
            fontFamily: { sans: ['Inter', 'system-ui', 'sans-serif'] },
          },
        },
      })],
    },
  },
});

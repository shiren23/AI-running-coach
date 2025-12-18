
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  define: {
    'process.env.API_KEY': JSON.stringify(process.env.API_KEY),
    'process.env.AI_PROVIDER': JSON.stringify(process.env.AI_PROVIDER),
    'process.env.AI_BASE_URL': JSON.stringify(process.env.AI_BASE_URL),
    'process.env.AI_MODEL': JSON.stringify(process.env.AI_MODEL)
  }
});

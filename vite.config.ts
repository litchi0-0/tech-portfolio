import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

// 本地 /api 代理到 nu-server；后端未就绪时前端静默降级
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': { target: 'http://localhost:8080', changeOrigin: true },
    },
  },
  test: {
    include: ['src/**/*.test.{ts,tsx}'],
    environment: 'node',
    css: { include: [/\.css\?raw$/] },
  },
});

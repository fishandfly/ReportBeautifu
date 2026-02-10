import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // 代码分割：将大型依赖单独分包
    rollupOptions: {
      output: {
        manualChunks: {
          apexcharts: ['apexcharts'],
          html2canvas: ['html2canvas'],
        },
      },
    },
    // 提高 chunk 大小警告阈值
    chunkSizeWarningLimit: 600,
  },
})

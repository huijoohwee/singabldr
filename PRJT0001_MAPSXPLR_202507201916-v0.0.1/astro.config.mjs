import { defineConfig } from 'astro/config'
import vue from '@astrojs/vue'
import tailwind from '@astrojs/tailwind'

export default defineConfig({
  integrations: [vue(), tailwind()],
  
  // 性能优化
  build: {
    inlineStylesheets: 'auto',
    split: true
  },
  
  // 压缩优化
  compressHTML: true,
  
  // 预加载优化
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'viewport'
  },
  
  // Vite优化
  vite: {
    build: {
      rollupOptions: {
        output: {
          manualChunks: {
            'vendor': ['vue', 'pinia'],
            'map': ['leaflet'],
            'ui': ['element-plus']
          }
        }
      }
    },
    optimizeDeps: {
      include: ['leaflet', 'element-plus', 'vue', 'pinia']
    }
  }
})

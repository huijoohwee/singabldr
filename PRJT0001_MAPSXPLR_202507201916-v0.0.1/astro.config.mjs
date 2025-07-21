import { defineConfig } from 'astro/config';
import vue from '@astrojs/vue';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  integrations: [vue(), tailwind()],
  vite: {
    server: {
      hmr: {
        overlay: false  // 禁用错误覆盖层
      }
    },
    // 禁用编辑器集成
    define: {
      __VUE_PROD_DEVTOOLS__: false
    }
  }
});

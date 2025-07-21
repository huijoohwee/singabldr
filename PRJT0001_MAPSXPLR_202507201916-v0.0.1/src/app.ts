import { createApp } from 'vue';
import { createPinia } from 'pinia';
import ElementPlus from 'element-plus';
import 'element-plus/dist/index.css';
import 'leaflet/dist/leaflet.css';

export default (App: any) => {
  const app = createApp(App);
  const pinia = createPinia();
  
  app.use(pinia);
  app.use(ElementPlus);
  
  return app;
};
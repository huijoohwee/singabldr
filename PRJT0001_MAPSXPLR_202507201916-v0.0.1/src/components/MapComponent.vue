<template>
  <div id="map" class="w-full h-full"></div>
</template>

<script setup lang="ts">
import { onMounted, ref, onUnmounted } from 'vue';

interface Props {
  locations?: Array<{
    id: number;
    name: string;
    coordinates: [number, number];
    description: string;
  }>;
}

const props = withDefaults(defineProps<Props>(), {
  locations: () => []
});

const map = ref<L.Map | null>(null);
const markers = ref<L.Marker[]>([]);

onMounted(async () => {
  try {
    // 等待Leaflet加载
    await new Promise((resolve) => {
      if (window.L) {
        resolve(true);
      } else {
        const checkLeaflet = setInterval(() => {
          if (window.L) {
            clearInterval(checkLeaflet);
            resolve(true);
          }
        }, 100);
      }
    });

    // 初始化地图
    const mapElement = document.getElementById('map');
    if (mapElement) {
      map.value = L.map('map', {
        center: [1.3521, 103.8198], // 新加坡中心
        zoom: 11,
        zoomControl: false,
        attributionControl: true
      });

      // 添加瓦片图层
      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
        maxZoom: 19
      }).addTo(map.value);

      // 添加标记点
      if (props.locations && props.locations.length > 0) {
        const group = new L.FeatureGroup();
        
        props.locations.forEach((location) => {
          const marker = L.marker([location.coordinates[0], location.coordinates[1]])
            .bindPopup(`<b>${location.name}</b><br>${location.description}`);
          
          marker.addTo(map.value!);
          markers.value.push(marker);
          group.addLayer(marker);
        });

        // 调整地图视图以包含所有标记
        if (props.locations.length > 1) {
          map.value.fitBounds(group.getBounds(), { padding: [20, 20] });
        } else {
          map.value.setView([props.locations[0].coordinates[0], props.locations[0].coordinates[1]], 15);
        }
      }
    }
  } catch (error) {
    console.error('地图初始化失败:', error);
  }
});

onUnmounted(() => {
  if (map.value) {
    map.value.remove();
  }
});
</script>

<style scoped>
#map {
  min-height: 400px;
}
</style>
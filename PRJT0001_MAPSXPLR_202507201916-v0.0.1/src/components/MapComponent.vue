<template>
  <div id="map" class="w-full h-full"></div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';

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

const map = ref<google.maps.Map | null>(null);
const markers = ref<google.maps.marker.AdvancedMarkerElement[]>([]);

onMounted(async () => {
  try {
    // 等待Google Maps API加载
    await new Promise((resolve) => {
      if (window.google && window.google.maps) {
        resolve(true);
      } else {
        const checkGoogle = setInterval(() => {
          if (window.google && window.google.maps) {
            clearInterval(checkGoogle);
            resolve(true);
          }
        }, 100);
      }
    });

    // 导入必要的Google Maps库
    const { Map } = await google.maps.importLibrary('maps') as google.maps.MapsLibrary;
    const { AdvancedMarkerElement } = await google.maps.importLibrary('marker') as google.maps.MarkerLibrary;
    const { LatLngBounds } = await google.maps.importLibrary('core') as google.maps.CoreLibrary;

    // 初始化地图
    const mapElement = document.getElementById('map');
    if (mapElement) {
      map.value = new Map(mapElement, {
        center: { lat: 1.3521, lng: 103.8198 }, // 新加坡中心
        zoom: 11,
        mapId: '4504f8b37365c3d0',
        gestureHandling: 'greedy',
        zoomControl: false,
        mapTypeControl: false,
        scaleControl: false,
        streetViewControl: false,
        rotateControl: false,
        fullscreenControl: false,
      });

      // 添加标记点
      if (props.locations && props.locations.length > 0) {
        const bounds = new LatLngBounds();
        
        props.locations.forEach((location) => {
          const position = {
            lat: location.coordinates[0],
            lng: location.coordinates[1]
          };

          // 创建标记
          const marker = new AdvancedMarkerElement({
            map: map.value,
            position: position,
            title: location.name,
          });

          markers.value.push(marker);
          bounds.extend(position);
        });

        // 调整地图视图以包含所有标记
        if (props.locations.length > 1) {
          map.value.fitBounds(bounds);
        } else {
          map.value.setCenter({
            lat: props.locations[0].coordinates[0],
            lng: props.locations[0].coordinates[1]
          });
          map.value.setZoom(15);
        }
      }
    }
  } catch (error) {
    console.error('地图初始化失败:', error);
  }
});
</script>

<style scoped>
#map {
  min-height: 400px;
}
</style>
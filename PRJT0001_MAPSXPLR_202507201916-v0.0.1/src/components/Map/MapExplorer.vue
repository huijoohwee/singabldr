<template>
  <div class="map-explorer">
    <!-- 地图控制面板 -->
    <div class="map-controls mb-4">
      <el-row :gutter="12">
        <el-col :span="6">
          <el-button @click="getCurrentLocation" type="primary" size="small">
            <el-icon><Location /></el-icon>
            定位
          </el-button>
        </el-col>
        <el-col :span="6">
          <el-button @click="clearAllMarkers" size="small">
            <el-icon><Delete /></el-icon>
            清除
          </el-button>
        </el-col>
        <el-col :span="6">
          <el-select v-model="viewMode" @change="changeMapView" size="small">
            <el-option label="标准" value="normal" />
            <el-option label="卫星" value="satellite" />
            <el-option label="地形" value="terrain" />
          </el-select>
        </el-col>
        <el-col :span="6">
          <el-button @click="showAllMarkers" size="small">
            <el-icon><View /></el-icon>
            全览
          </el-button>
        </el-col>
      </el-row>
    </div>
    
    <!-- 地图容器 -->
    <div id="map" class="map-container" style="height: 400px; border-radius: 8px;"></div>
    
    <!-- 位置信息面板 -->
    <div v-if="selectedLocation" class="location-info mt-4 p-4 bg-gray-50 rounded-lg">
      <h4 class="font-semibold mb-2">{{ selectedLocation.name }}</h4>
      <p class="text-sm text-gray-600 mb-2">{{ selectedLocation.description }}</p>
      <p class="text-xs text-gray-500">
        坐标: {{ formatCoordinates(selectedLocation.latitude, selectedLocation.longitude) }}
      </p>
      <div class="mt-3">
        <el-button @click="editLocation" size="small" type="primary">编辑</el-button>
        <el-button @click="deleteLocation" size="small" type="danger">删除</el-button>
      </div>
    </div>
    
    <!-- 添加位置对话框 -->
    <el-dialog v-model="showAddDialog" title="添加新位置" width="400px">
      <el-form :model="newLocation" label-width="80px">
        <el-form-item label="名称">
          <el-input v-model="newLocation.name" placeholder="请输入位置名称" />
        </el-form-item>
        <el-form-item label="描述">
          <el-input v-model="newLocation.description" type="textarea" placeholder="请输入位置描述" />
        </el-form-item>
        <el-form-item label="分类">
          <el-select v-model="newLocation.category" placeholder="选择分类">
            <el-option label="餐厅" value="restaurant" />
            <el-option label="景点" value="attraction" />
            <el-option label="住宿" value="hotel" />
            <el-option label="购物" value="shopping" />
            <el-option label="其他" value="other" />
          </el-select>
        </el-form-item>
        <el-form-item label="标签">
          <el-input v-model="newLocation.tags" placeholder="用逗号分隔多个标签" />
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showAddDialog = false">取消</el-button>
        <el-button @click="saveNewLocation" type="primary">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick } from 'vue';
import { useMapStore } from '../../stores/map';
import { geoUtils } from '../../utils/geo';
import L from 'leaflet';
import { ElMessage } from 'element-plus';
import { Location, Delete, View } from '@element-plus/icons-vue';

const mapStore = useMapStore();
const map = ref<L.Map | null>(null);
const viewMode = ref('normal');
const selectedLocation = ref(null);
const showAddDialog = ref(false);
const newLocation = ref({
  name: '',
  description: '',
  category: '',
  tags: '',
  latitude: 0,
  longitude: 0
});

// 地图图层配置
const mapLayers = {
  normal: L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'),
  satellite: L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}'),
  terrain: L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png')
};

onMounted(() => {
  initMap();
});

function initMap() {
  nextTick(() => {
    // 初始化地图
    map.value = L.map('map').setView([39.9042, 116.4074], 13);
    
    // 添加默认图层
    mapLayers.normal.addTo(map.value);
    
    // 地图点击事件
    map.value.on('click', (e: L.LeafletMouseEvent) => {
      const { lat, lng } = e.latlng;
      newLocation.value.latitude = lat;
      newLocation.value.longitude = lng;
      showAddDialog.value = true;
    });
    
    // 加载已保存的位置
    loadSavedLocations();
    
    mapStore.setMapInstance(map.value);
  });
}

function getCurrentLocation() {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;
        map.value?.setView([latitude, longitude], 15);
        
        // 添加当前位置标记
        const marker = L.marker([latitude, longitude])
          .addTo(map.value!)
          .bindPopup('您的当前位置')
          .openPopup();
          
        mapStore.setCurrentLocation({ latitude, longitude });
        ElMessage.success('定位成功');
      },
      (error) => {
        ElMessage.error('定位失败，请检查位置权限');
      }
    );
  } else {
    ElMessage.error('浏览器不支持地理定位');
  }
}

function changeMapView(mode: string) {
  if (map.value) {
    // 移除当前图层
    map.value.eachLayer((layer) => {
      if (layer instanceof L.TileLayer) {
        map.value!.removeLayer(layer);
      }
    });
    
    // 添加新图层
    mapLayers[mode as keyof typeof mapLayers].addTo(map.value);
  }
}

function clearAllMarkers() {
  if (map.value) {
    map.value.eachLayer((layer) => {
      if (layer instanceof L.Marker) {
        map.value!.removeLayer(layer);
      }
    });
    mapStore.clearAllLocations();
    ElMessage.success('已清除所有标记');
  }
}

function showAllMarkers() {
  const locations = mapStore.locations;
  if (locations.length > 0) {
    const group = new L.FeatureGroup(locations.map(loc => 
      L.marker([loc.latitude, loc.longitude])
    ));
    map.value?.fitBounds(group.getBounds().pad(0.1));
  }
}

function loadSavedLocations() {
  mapStore.locations.forEach(location => {
    addMarkerToMap(location);
  });
}

function addMarkerToMap(location: any) {
  if (map.value) {
    const marker = L.marker([location.latitude, location.longitude])
      .addTo(map.value)
      .bindPopup(`
        <div>
          <h4>${location.name}</h4>
          <p>${location.description || ''}</p>
          <small>${formatCoordinates(location.latitude, location.longitude)}</small>
        </div>
      `);
      
    marker.on('click', () => {
      selectedLocation.value = location;
    });
  }
}

function saveNewLocation() {
  if (!newLocation.value.name.trim()) {
    ElMessage.error('请输入位置名称');
    return;
  }
  
  const location = {
    id: Date.now().toString(),
    name: newLocation.value.name,
    description: newLocation.value.description,
    category: newLocation.value.category,
    tags: newLocation.value.tags.split(',').map(tag => tag.trim()).filter(Boolean),
    latitude: newLocation.value.latitude,
    longitude: newLocation.value.longitude,
    createdAt: new Date(),
    updatedAt: new Date()
  };
  
  mapStore.addLocation(location);
  addMarkerToMap(location);
  
  // 重置表单
  newLocation.value = {
    name: '',
    description: '',
    category: '',
    tags: '',
    latitude: 0,
    longitude: 0
  };
  
  showAddDialog.value = false;
  ElMessage.success('位置已保存');
}

function editLocation() {
  // 编辑位置逻辑
  ElMessage.info('编辑功能开发中');
}

function deleteLocation() {
  if (selectedLocation.value) {
    mapStore.removeLocation(selectedLocation.value.id);
    // 从地图移除标记
    map.value?.eachLayer((layer) => {
      if (layer instanceof L.Marker) {
        const pos = layer.getLatLng();
        if (pos.lat === selectedLocation.value.latitude && 
            pos.lng === selectedLocation.value.longitude) {
          map.value!.removeLayer(layer);
        }
      }
    });
    selectedLocation.value = null;
    ElMessage.success('位置已删除');
  }
}

function formatCoordinates(lat: number, lng: number): string {
  return geoUtils.formatCoordinates(lat, lng);
}
</script>

<style scoped>
.map-explorer {
  width: 100%;
}

.map-container {
  border: 1px solid #e5e7eb;
}

.location-info {
  border: 1px solid #e5e7eb;
}
</style>
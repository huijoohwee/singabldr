<template>
  <div class="map-explorer">
    <!-- 地图控制面板 - 响应式优化 -->
    <div class="map-controls mb-4">
      <!-- 桌面端控制面板 -->
      <div class="hidden md:block">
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
      
      <!-- 移动端控制面板 -->
      <div class="md:hidden">
        <div class="grid grid-cols-2 gap-2 mb-2">
          <button 
            @click="getCurrentLocation" 
            class="mobile-control-btn bg-blue-500 text-white"
          >
            <el-icon class="text-lg"><Location /></el-icon>
            <span class="text-xs">定位</span>
          </button>
          <button 
            @click="clearAllMarkers" 
            class="mobile-control-btn bg-gray-100"
          >
            <el-icon class="text-lg"><Delete /></el-icon>
            <span class="text-xs">清除</span>
          </button>
        </div>
        <div class="grid grid-cols-2 gap-2">
          <select 
            v-model="viewMode" 
            @change="changeMapView"
            class="mobile-control-select"
          >
            <option value="normal">标准地图</option>
            <option value="satellite">卫星图</option>
            <option value="terrain">地形图</option>
          </select>
          <button 
            @click="showAllMarkers" 
            class="mobile-control-btn bg-gray-100"
          >
            <el-icon class="text-lg"><View /></el-icon>
            <span class="text-xs">全览</span>
          </button>
        </div>
      </div>
    </div>
    
    <!-- 响应式地图容器 -->
    <div id="map" class="map-container" :style="mapContainerStyle"></div>
    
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
    
    <!-- 地点详情弹窗 -->
    <LocationDetailModal
      v-model="showLocationDetail"
      :location="selectedLocationForDetail"
      @locate="focusOnLocation"
      @navigate="navigateToLocation"
      @share="shareLocation"
      @edit="editLocation"
      @favorite="toggleLocationFavorite"
      @rate="rateLocation"
      @addToRoute="addLocationToRoute"
    />
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, nextTick } from 'vue';
import { useMapStore } from '../../stores/map';
import { geoUtils } from '../../utils/geo';
import L from 'leaflet';
import { ElMessage } from 'element-plus';
import { Location, Delete, View } from '@element-plus/icons-vue';
import LocationDetailModal from '../LocationDetailModal.vue';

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

const showLocationDetail = ref(false);
const selectedLocationForDetail = ref<Location | null>(null);

// 显示地点详情
const showLocationDetails = (location: Location) => {
  selectedLocationForDetail.value = location;
  showLocationDetail.value = true;
};

// 聚焦到地点
const focusOnLocation = (location: Location) => {
  if (map.value) {
    map.value.setView([location.latitude, location.longitude], 16);
  }
};

// 导航到地点
const navigateToLocation = (location: Location) => {
  const url = `https://maps.google.com/maps?daddr=${location.latitude},${location.longitude}`;
  window.open(url, '_blank');
};

// 分享地点
const shareLocation = (location: Location) => {
  if (navigator.share) {
    navigator.share({
      title: location.name,
      text: location.description,
      url: `${window.location.origin}?lat=${location.latitude}&lng=${location.longitude}`
    });
  } else {
    // 复制到剪贴板
    const shareText = `${location.name} - ${location.latitude},${location.longitude}`;
    navigator.clipboard.writeText(shareText);
    ElMessage.success('地点信息已复制到剪贴板');
  }
};

// 切换收藏状态
const toggleLocationFavorite = (location: Location, isFavorite: boolean) => {
  mapStore.updateLocation(location.id, { isFavorite });
  ElMessage.success(isFavorite ? '已添加到收藏' : '已取消收藏');
};

// 评分地点
const rateLocation = (location: Location, rating: number) => {
  mapStore.updateLocation(location.id, { rating });
  ElMessage.success('评分已保存');
};

// 添加到路线
const addLocationToRoute = (location: Location) => {
  // 这里需要集成路线管理功能
  ElMessage.success('已添加到路线规划');
};

// 修改标记点击事件，显示详情而不是简单弹窗
function addMarkerToMap(location: Location) {
  const marker = L.marker([location.latitude, location.longitude])
    .addTo(map.value!)
    .on('click', () => {
      showLocationDetails(location);
    });
  
  mapStore.markers.push(marker);
}

// 响应式地图容器高度
const mapContainerStyle = computed(() => {
  // 在移动设备上使用较小的高度
  const isMobile = window.innerWidth < 768;
  const height = isMobile ? '300px' : '400px';
  return {
    height,
    borderRadius: '8px'
  };
});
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

/* 移动端控制按钮样式 */
.mobile-control-btn {
  @apply flex flex-col items-center justify-center p-2 rounded-lg shadow-sm;
  min-height: 60px;
}

.mobile-control-select {
  @apply w-full p-2 bg-white border border-gray-200 rounded-lg shadow-sm text-sm;
  min-height: 60px;
}

/* 响应式地图容器 */
@media (max-width: 640px) {
  .map-container {
    height: 250px !important;
  }
}

@media (min-width: 641px) and (max-width: 768px) {
  .map-container {
    height: 300px !important;
  }
}

@media (min-width: 769px) and (max-width: 1024px) {
  .map-container {
    height: 400px !important;
  }
}

@media (min-width: 1025px) {
  .map-container {
    height: 500px !important;
  }
}
</style>
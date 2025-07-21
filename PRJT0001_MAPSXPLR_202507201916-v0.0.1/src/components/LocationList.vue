<template>
  <div class="location-list">
    <!-- 列表头部 -->
    <div class="flex justify-between items-center mb-4">
      <h3 class="text-xl font-semibold text-gray-800">
        📋 位置列表 ({{ totalLocations }})
      </h3>
      <el-button 
        @click="showAddDialog = true"
        type="primary"
        icon="Plus"
        size="small"
      >
        添加位置
      </el-button>
    </div>
    
    <!-- 搜索和筛选 -->
    <div class="mb-4 space-y-2">
      <el-input
        v-model="searchQuery"
        placeholder="搜索位置..."
        prefix-icon="Search"
        size="small"
        clearable
      />
      
      <el-select
        v-model="selectedCategory"
        placeholder="选择分类"
        size="small"
        clearable
        style="width: 100%"
      >
        <el-option label="全部" value="" />
        <el-option label="餐厅" value="餐厅" />
        <el-option label="景点" value="景点" />
        <el-option label="酒店" value="酒店" />
        <el-option label="购物" value="购物" />
        <el-option label="交通" value="交通" />
      </el-select>
    </div>
    
    <!-- 位置卡片列表 -->
    <div class="space-y-3 max-h-96 overflow-y-auto">
      <LocationCard
        v-for="location in filteredLocations"
        :key="location.id"
        :location="location"
        @locate="handleLocate"
        @edit="handleEdit"
        @delete="handleDelete"
        @rate="handleRate"
      />
      
      <div v-if="filteredLocations.length === 0" class="text-center py-8 text-gray-500">
        <el-icon size="48" class="mb-2"><LocationInformation /></el-icon>
        <p>{{ searchQuery ? '未找到匹配的位置' : '暂无位置标记' }}</p>
        <p class="text-sm">{{ searchQuery ? '尝试其他搜索词' : '点击地图添加位置标记' }}</p>
      </div>
    </div>
    
    <!-- 添加位置对话框 -->
    <el-dialog
      v-model="showAddDialog"
      title="添加新位置"
      width="400px"
    >
      <el-form :model="newLocation" label-width="80px">
        <el-form-item label="名称">
          <el-input v-model="newLocation.name" placeholder="输入位置名称" />
        </el-form-item>
        <el-form-item label="纬度">
          <el-input-number v-model="newLocation.lat" :precision="6" style="width: 100%" />
        </el-form-item>
        <el-form-item label="经度">
          <el-input-number v-model="newLocation.lng" :precision="6" style="width: 100%" />
        </el-form-item>
        <el-form-item label="描述">
          <el-input v-model="newLocation.description" type="textarea" rows="2" />
        </el-form-item>
        <el-form-item label="分类">
          <el-select v-model="newLocation.category" style="width: 100%">
            <el-option label="餐厅" value="餐厅" />
            <el-option label="景点" value="景点" />
            <el-option label="酒店" value="酒店" />
            <el-option label="购物" value="购物" />
            <el-option label="交通" value="交通" />
          </el-select>
        </el-form-item>
      </el-form>
      
      <template #footer>
        <el-button @click="showAddDialog = false">取消</el-button>
        <el-button type="primary" @click="handleAddLocation">添加</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { ElButton, ElInput, ElSelect, ElOption, ElDialog, ElForm, ElFormItem, ElInputNumber, ElIcon, ElMessage } from 'element-plus';
import { LocationInformation } from '@element-plus/icons-vue';
import LocationCard from './LocationCard.vue';
import type { Location } from '../stores/map';

// 使用 ref 来存储 store，确保响应式
const mapStore = ref<any>(null);
const searchQuery = ref('');
const selectedCategory = ref('');
const showAddDialog = ref(false);
const newLocation = ref({
  name: '',
  lat: 39.9042,
  lng: 116.4074,
  description: '',
  category: ''
});

// 初始化 store
const initStore = async () => {
  if (typeof window === 'undefined') return;
  
  try {
    const { useMapStore } = await import('../stores/map');
    mapStore.value = useMapStore();
  } catch (error) {
    console.error('Failed to initialize store:', error);
  }
};

// 安全的计算属性
const totalLocations = computed(() => {
  return mapStore.value?.totalLocations || 0;
});

const filteredLocations = computed(() => {
  if (!mapStore.value || !mapStore.value.locations) return [];
  
  let filtered = mapStore.value.locations;
  
  // 按搜索词筛选
  if (searchQuery.value) {
    filtered = mapStore.value.searchLocations ? mapStore.value.searchLocations(searchQuery.value) : [];
  }
  
  // 按分类筛选
  if (selectedCategory.value) {
    filtered = filtered.filter((loc: Location) => loc.category === selectedCategory.value);
  }
  
  return filtered;
});

const handleLocate = (location: Location) => {
  if (mapStore.value?.mapInstance) {
    mapStore.value.mapInstance.setView(location.coordinates, 15);
    mapStore.value.setSelectedLocation(location);
    ElMessage.success(`已定位到: ${location.name}`);
  }
};

const handleEdit = (location: Location) => {
  // TODO: 实现编辑功能
  ElMessage.info('编辑功能开发中...');
};

const handleDelete = (location: Location) => {
  if (mapStore.value) {
    mapStore.value.removeLocation(location.id);
    // 同时从地图上移除标记
    const markerIndex = mapStore.value.markers.findIndex((marker: any) => {
      const markerLatLng = marker.getLatLng();
      return markerLatLng.lat === location.coordinates[0] && markerLatLng.lng === location.coordinates[1];
    });
    
    if (markerIndex > -1) {
      mapStore.value.mapInstance.removeLayer(mapStore.value.markers[markerIndex]);
      mapStore.value.markers.splice(markerIndex, 1);
    }
    
    ElMessage.success(`已删除位置: ${location.name}`);
  }
};

const handleRate = (location: Location, rating: number) => {
  if (mapStore.value) {
    mapStore.value.updateLocation(location.id, { rating });
    ElMessage.success(`已为 ${location.name} 评分: ${rating} 星`);
  }
};

const handleAddLocation = () => {
  if (!newLocation.value.name) {
    ElMessage.warning('请输入位置名称');
    return;
  }
  
  if (mapStore.value) {
    const location = mapStore.value.addLocation({
      name: newLocation.value.name,
      coordinates: [newLocation.value.lat, newLocation.value.lng],
      description: newLocation.value.description,
      category: newLocation.value.category
    });
    
    // 在地图上添加标记
    if (mapStore.value.mapInstance && typeof window !== 'undefined') {
      import('leaflet').then(({ default: L }) => {
        const marker = new L.Marker([newLocation.value.lat, newLocation.value.lng]).addTo(mapStore.value.mapInstance);
        marker.bindPopup(`
          <div class="p-2">
            <h3 class="font-semibold">${newLocation.value.name}</h3>
            <p class="text-sm text-gray-600">${newLocation.value.description || '无描述'}</p>
          </div>
        `);
        mapStore.value.markers.push(marker);
      });
    }
    
    ElMessage.success(`已添加位置: ${newLocation.value.name}`);
    showAddDialog.value = false;
    
    // 重置表单
    newLocation.value = {
      name: '',
      lat: 39.9042,
      lng: 116.4074,
      description: '',
      category: ''
    };
  }
};

onMounted(() => {
  initStore();
});
</script>

<style scoped>
.location-list {
  @apply h-full;
}
</style>
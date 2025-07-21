<template>
  <div class="location-card bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200">
    <div class="p-4">
      <!-- 卡片头部 -->
      <div class="flex justify-between items-start mb-3">
        <div class="flex-1">
          <h3 class="text-lg font-semibold text-gray-800 mb-1">{{ location?.name || '未命名位置' }}</h3>
          <p class="text-sm text-gray-500">{{ location?.coordinates ? formatCoordinates(location.coordinates) : '坐标未知' }}</p>
        </div>
        <div class="flex gap-1 ml-2" v-if="location">
          <el-button 
            @click="$emit('locate', location)"
            type="primary"
            icon="Location"
            size="small"
            circle
            title="定位到此处"
          />
          <el-button 
            @click="$emit('edit', location)"
            type="info"
            icon="Edit"
            size="small"
            circle
            title="编辑"
          />
          <el-button 
            @click="$emit('delete', location)"
            type="danger"
            icon="Delete"
            size="small"
            circle
            title="删除"
          />
        </div>
      </div>
      
      <!-- 描述 -->
      <p v-if="location?.description" class="text-gray-600 text-sm mb-3">
        {{ location.description }}
      </p>
      
      <!-- 标签和评分 -->
      <div class="flex justify-between items-center">
        <div class="flex gap-2">
          <el-tag 
            v-if="location?.category"
            :type="getCategoryType(location.category)"
            size="small"
          >
            {{ location.category }}
          </el-tag>
        </div>
        
        <div class="flex items-center gap-2">
          <el-rate 
            v-if="location?.rating"
            v-model="location.rating"
            :disabled="!editable"
            size="small"
            @change="$emit('rate', location, $event)"
          />
          <span class="text-xs text-gray-400">{{ location?.timestamp ? formatTime(location.timestamp) : '' }}</span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { ElButton, ElTag, ElRate } from 'element-plus';
import type { Location } from '../stores/map';

interface Props {
  location?: Location; // 改为可选属性
  editable?: boolean;
}

interface Emits {
  locate: [location: Location];
  edit: [location: Location];
  delete: [location: Location];
  rate: [location: Location, rating: number];
}

const props = withDefaults(defineProps<Props>(), {
  editable: true
});

defineEmits<Emits>();

const formatCoordinates = (coords: [number, number]) => {
  if (!coords || coords.length !== 2) return '坐标无效';
  return `${coords[0].toFixed(4)}, ${coords[1].toFixed(4)}`;
};

const formatTime = (timestamp: string) => {
  if (!timestamp) return '';
  
  try {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    
    const minutes = Math.floor(diff / (1000 * 60));
    const hours = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (minutes < 60) {
      return `${minutes}分钟前`;
    } else if (hours < 24) {
      return `${hours}小时前`;
    } else if (days < 7) {
      return `${days}天前`;
    } else {
      return date.toLocaleDateString('zh-CN');
    }
  } catch (error) {
    return '时间无效';
  }
};

const getCategoryType = (category: string) => {
  const typeMap: Record<string, string> = {
    '餐厅': 'success',
    '景点': 'primary',
    '酒店': 'warning',
    '购物': 'info',
    '交通': 'danger'
  };
  return typeMap[category] || 'default';
};
</script>

<style scoped>
.location-card {
  @apply border border-gray-200;
}

.location-card:hover {
  @apply border-blue-300;
}
</style>
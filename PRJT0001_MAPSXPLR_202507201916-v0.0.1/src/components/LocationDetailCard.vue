<template>
  <div class="location-detail-card bg-white rounded-xl shadow-lg overflow-hidden">
    <!-- 图片轮播区域 -->
    <div v-if="location.images?.length" class="relative h-48 bg-gray-200">
      <el-carousel 
        :height="'192px'"
        indicator-position="inside"
        arrow="hover"
      >
        <el-carousel-item v-for="image in location.images" :key="image.id">
          <img 
            :src="image.url" 
            :alt="image.caption || location.name"
            class="w-full h-full object-cover"
          />
        </el-carousel-item>
      </el-carousel>
      
      <!-- 收藏按钮 -->
      <el-button
        @click="toggleFavorite"
        :type="location.isFavorite ? 'danger' : 'info'"
        :icon="location.isFavorite ? 'StarFilled' : 'Star'"
        circle
        class="absolute top-3 right-3 bg-white/80 backdrop-blur-sm"
      />
    </div>
    
    <!-- 主要信息区域 -->
    <div class="p-6">
      <!-- 标题和基本信息 -->
      <div class="mb-4">
        <div class="flex justify-between items-start mb-2">
          <h2 class="text-xl font-bold text-gray-900">{{ location.name }}</h2>
          <div class="flex items-center gap-2">
            <el-tag 
              v-if="location.category"
              :type="getCategoryType(location.category)"
              size="small"
            >
              {{ getCategoryIcon(location.category) }} {{ location.category }}
            </el-tag>
          </div>
        </div>
        
        <!-- 评分和价格 -->
        <div class="flex items-center justify-between mb-3">
          <div class="flex items-center gap-2">
            <el-rate 
              v-model="displayRating"
              :disabled="!editable"
              size="small"
              @change="handleRatingChange"
            />
            <span class="text-sm text-gray-600">
              ({{ location.reviews?.length || 0 }} 评价)
            </span>
          </div>
          <el-tag 
            v-if="location.priceRange"
            :type="getPriceType(location.priceRange)"
            size="small"
          >
            {{ getPriceDisplay(location.priceRange) }}
          </el-tag>
        </div>
        
        <!-- 地址和联系信息 -->
        <div class="space-y-2 text-sm text-gray-600">
          <div v-if="location.address" class="flex items-center gap-2">
            <el-icon><Position /></el-icon>
            <span>{{ location.address }}</span>
          </div>
          <div v-if="location.phone" class="flex items-center gap-2">
            <el-icon><Phone /></el-icon>
            <a :href="`tel:${location.phone}`" class="text-blue-600 hover:underline">
              {{ location.phone }}
            </a>
          </div>
          <div v-if="location.website" class="flex items-center gap-2">
            <el-icon><Link /></el-icon>
            <a :href="location.website" target="_blank" class="text-blue-600 hover:underline">
              访问官网
            </a>
          </div>
        </div>
      </div>
      
      <!-- 描述 -->
      <div v-if="location.description" class="mb-4">
        <p class="text-gray-700 leading-relaxed">{{ location.description }}</p>
      </div>
      
      <!-- 营业时间 -->
      <div v-if="location.openingHours" class="mb-4">
        <h4 class="font-semibold text-gray-900 mb-2 flex items-center gap-2">
          <el-icon><Clock /></el-icon>
          营业时间
        </h4>
        <div class="bg-gray-50 rounded-lg p-3">
          <div class="grid grid-cols-1 gap-1 text-sm">
            <div v-for="(day, key) in location.openingHours" :key="key" class="flex justify-between">
              <span class="font-medium">{{ getDayName(key) }}:</span>
              <span class="text-gray-600">
                {{ formatOpeningHours(day) }}
              </span>
            </div>
          </div>
        </div>
      </div>
      
      <!-- 设施和特色 -->
      <div v-if="location.amenities?.length" class="mb-4">
        <h4 class="font-semibold text-gray-900 mb-2">设施特色</h4>
        <div class="flex flex-wrap gap-2">
          <el-tag 
            v-for="amenity in location.amenities" 
            :key="amenity"
            size="small"
            type="info"
          >
            {{ amenity }}
          </el-tag>
        </div>
      </div>
      
      <!-- 无障碍信息 -->
      <div v-if="location.accessibility" class="mb-4">
        <h4 class="font-semibold text-gray-900 mb-2">无障碍设施</h4>
        <div class="grid grid-cols-2 gap-2 text-sm">
          <div v-if="location.accessibility.wheelchairAccessible" class="flex items-center gap-1 text-green-600">
            <el-icon><Check /></el-icon>
            <span>轮椅通行</span>
          </div>
          <div v-if="location.accessibility.hasElevator" class="flex items-center gap-1 text-green-600">
            <el-icon><Check /></el-icon>
            <span>电梯</span>
          </div>
          <div v-if="location.accessibility.hasParking" class="flex items-center gap-1 text-green-600">
            <el-icon><Check /></el-icon>
            <span>停车场</span>
          </div>
          <div v-if="location.accessibility.petFriendly" class="flex items-center gap-1 text-green-600">
            <el-icon><Check /></el-icon>
            <span>宠物友好</span>
          </div>
        </div>
      </div>
      
      <!-- 标签 -->
      <div v-if="location.tags?.length" class="mb-4">
        <h4 class="font-semibold text-gray-900 mb-2">标签</h4>
        <div class="flex flex-wrap gap-2">
          <el-tag 
            v-for="tag in location.tags" 
            :key="tag"
            size="small"
            effect="plain"
          >
            #{{ tag }}
          </el-tag>
        </div>
      </div>
      
      <!-- 最近评价 -->
      <div v-if="location.reviews?.length" class="mb-4">
        <h4 class="font-semibold text-gray-900 mb-2">最近评价</h4>
        <div class="space-y-3 max-h-32 overflow-y-auto">
          <div 
            v-for="review in location.reviews.slice(0, 3)" 
            :key="review.id"
            class="bg-gray-50 rounded-lg p-3"
          >
            <div class="flex justify-between items-start mb-1">
              <el-rate :model-value="review.rating" disabled size="small" />
              <span class="text-xs text-gray-500">{{ formatDate(review.date) }}</span>
            </div>
            <p class="text-sm text-gray-700">{{ review.comment }}</p>
            <p v-if="review.author" class="text-xs text-gray-500 mt-1">- {{ review.author }}</p>
          </div>
        </div>
      </div>
      
      <!-- 操作按钮 -->
      <div class="flex gap-2 pt-4 border-t border-gray-200">
        <el-button 
          @click="$emit('locate', location)"
          type="primary"
          size="small"
          class="flex-1"
        >
          <el-icon><LocationIcon /></el-icon>
          在地图上查看
        </el-button>
        <el-button 
          @click="$emit('navigate', location)"
          type="success"
          size="small"
          class="flex-1"
        >
          <el-icon><Guide /></el-icon>
          导航
        </el-button>
        <el-button 
          @click="$emit('share', location)"
          size="small"
        >
          <el-icon><Share /></el-icon>
        </el-button>
        <el-button 
          @click="$emit('edit', location)"
          size="small"
        >
          <el-icon><Edit /></el-icon>
        </el-button>
      </div>
      
      <!-- 访问记录 -->
      <div class="mt-4 pt-4 border-t border-gray-200">
        <div class="flex justify-between items-center text-xs text-gray-500">
          <span>添加于 {{ formatDate(location.createdAt) }}</span>
          <span v-if="location.visitedAt">
            上次访问: {{ formatDate(location.visitedAt) }}
          </span>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { 
  ElCarousel, ElCarouselItem, ElButton, ElTag, ElRate, ElIcon
} from 'element-plus';
import { 
  StarFilled, Star, Position, Phone, Link, Clock, Check, 
  Location as LocationIcon, Guide, Share, Edit
} from '@element-plus/icons-vue';
import type { Location } from '../types';

interface Props {
  location: Location;
  editable?: boolean;
}

interface Emits {
  locate: [location: Location];
  navigate: [location: Location];
  share: [location: Location];
  edit: [location: Location];
  favorite: [location: Location, isFavorite: boolean];
  rate: [location: Location, rating: number];
}

const props = withDefaults(defineProps<Props>(), {
  editable: true
});

const emit = defineEmits<Emits>();

const displayRating = ref(props.location.rating || 0);

const toggleFavorite = () => {
  emit('favorite', props.location, !props.location.isFavorite);
};

const handleRatingChange = (rating: number) => {
  emit('rate', props.location, rating);
};

const getCategoryType = (category: string) => {
  const typeMap: Record<string, string> = {
    '餐厅': 'success',
    '咖啡厅': 'warning',
    '景点': 'primary',
    '博物馆': 'info',
    '酒店': 'warning',
    '购物': 'success',
    '交通': 'danger'
  };
  return typeMap[category] || 'default';
};

const getCategoryIcon = (category: string) => {
  const iconMap: Record<string, string> = {
    '餐厅': '🍽️',
    '咖啡厅': '☕',
    '景点': '🏛️',
    '博物馆': '🏛️',
    '酒店': '🏨',
    '购物': '🛍️',
    '交通': '🚇'
  };
  return iconMap[category] || '📍';
};

const getPriceType = (priceRange: string) => {
  const typeMap: Record<string, string> = {
    '免费': 'success',
    '经济': 'info',
    '中等': 'warning',
    '昂贵': 'danger',
    '奢华': 'danger'
  };
  return typeMap[priceRange] || 'default';
};

const getPriceDisplay = (priceRange: string) => {
  const displayMap: Record<string, string> = {
    '免费': '免费',
    '经济': '¥',
    '中等': '¥¥',
    '昂贵': '¥¥¥',
    '奢华': '¥¥¥¥'
  };
  return displayMap[priceRange] || priceRange;
};

const getDayName = (key: string) => {
  const dayMap: Record<string, string> = {
    monday: '周一',
    tuesday: '周二',
    wednesday: '周三',
    thursday: '周四',
    friday: '周五',
    saturday: '周六',
    sunday: '周日'
  };
  return dayMap[key] || key;
};

const formatOpeningHours = (timeSlots: any[]) => {
  if (!timeSlots || timeSlots.length === 0) return '休息';
  return timeSlots.map(slot => `${slot.open}-${slot.close}`).join(', ');
};

const formatDate = (date: Date) => {
  return new Date(date).toLocaleDateString('zh-CN');
};
</script>

<style scoped>
.location-detail-card {
  max-width: 400px;
  transition: all 0.3s ease;
}

.location-detail-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
}
</style>
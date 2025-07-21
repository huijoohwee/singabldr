<template>
  <div class="timeline-container">
    <div v-if="timelineItems.length === 0" class="empty-timeline">
      <div class="flex flex-col items-center justify-center h-32">
        <svg class="w-12 h-12 text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
        <p class="text-gray-400 text-sm">暂无行程安排</p>
        <p class="text-gray-500 text-xs mt-1">开始规划您的旅程</p>
      </div>
    </div>
    <div v-else class="timeline-list">
      <div 
        v-for="(item, index) in timelineItems" 
        :key="index"
        class="timeline-item fade-in"
        :style="{ animationDelay: `${index * 0.1}s` }"
      >
        <div class="timeline-time">{{ item.time }}</div>
        <div class="timeline-connector">
          <div class="timeline-dot"></div>
          <div v-if="index < timelineItems.length - 1" class="timeline-line"></div>
        </div>
        <div class="timeline-content">
          <div class="timeline-title">{{ item.title }}</div>
          <div class="timeline-description">{{ item.description }}</div>
          <div class="timeline-duration">⏱️ {{ item.duration }}</div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted } from 'vue'
import { useLocationStore } from '../../stores/locationStore'

interface TimelineItem {
  time: string
  title: string
  description: string
  duration: string
}

const locationStore = useLocationStore()
const timelineItems = ref<TimelineItem[]>([])

// 模拟时间线数据
const mockTimelineData: TimelineItem[] = [
  {
    time: '09:00',
    title: '出发地点',
    description: '从酒店出发前往第一个景点',
    duration: '30分钟'
  },
  {
    time: '09:30',
    title: '景点A',
    description: '参观著名景点，拍照留念',
    duration: '2小时'
  },
  {
    time: '12:00',
    title: '午餐时间',
    description: '在该餐厅用餐',
    duration: '1小时'
  },
  {
    time: '14:00',
    title: '景点B',
    description: '继续游览下一个目的地',
    duration: '2.5小时'
  }
]

onMounted(() => {
  // 这里可以从 store 或 API 获取真实数据
  timelineItems.value = mockTimelineData
})
</script>

<style scoped>
.timeline-container {
  height: 100%;
  overflow-y: auto;
  padding: 0.5rem;
}

.empty-timeline {
  display: flex;
  align-items: center;
  justify-content: center;
  height: 100%;
  text-align: center;
}

.timeline-list {
  padding: 0.5rem 0;
}

/* 动画效果 */
@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.fade-in {
  animation: fadeIn 0.5s ease-out forwards;
  opacity: 0;
}

/* Safari 优化 */
@supports (-webkit-appearance: none) {
  .timeline-container {
    -webkit-overflow-scrolling: touch;
  }
}
</style>
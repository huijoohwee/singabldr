<template>
  <div>
    <!-- 加载状态 -->
    <div v-if="loading" class="loading-container">
      <slot name="loading">
        <!-- AI响应加载 -->
        <div v-if="type === 'ai'" class="ai-loading">
          <div class="loading-spinner"></div>
          <div class="loading-text">
            <p>{{ aiLoadingText }}</p>
            <div class="progress-bar">
              <div class="progress-fill" :style="{ width: progress + '%' }"></div>
            </div>
          </div>
        </div>
        
        <!-- 地图加载 -->
        <div v-else-if="type === 'map'" class="map-loading">
          <div class="map-skeleton"></div>
          <p>正在加载地图...</p>
        </div>
        
        <!-- 骨架屏加载 -->
        <div v-else-if="type === 'skeleton'" class="skeleton-container">
          <div 
            v-for="n in lines" 
            :key="n"
            class="skeleton-line"
            :style="{
              width: n === 1 ? '100%' : n % 3 === 0 ? '60%' : n % 2 === 0 ? '80%' : '40%',
              height: n === 1 ? '2rem' : '1rem'
            }"
          ></div>
        </div>
        
        <!-- 默认旋转加载 -->
        <div v-else class="spinner-container">
          <div class="spinner"></div>
          <p v-if="loadingText" class="loading-text">{{ loadingText }}</p>
        </div>
      </slot>
    </div>
    
    <!-- 错误状态 -->
    <div v-else-if="error" class="error-container">
      <slot name="error" :retry="$emit('retry')">
        <div class="error-icon">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-12 h-12">
            <path fill-rule="evenodd" d="M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z" clip-rule="evenodd" />
          </svg>
        </div>
        <h3 class="error-title">{{ errorTitle || '出现错误' }}</h3>
        <p class="error-message">{{ errorMessage || error }}</p>
        <button v-if="retryable" @click="$emit('retry')" class="retry-button">
          重试
        </button>
      </slot>
    </div>
    
    <!-- 空状态 -->
    <div v-else-if="empty" class="empty-container">
      <slot name="empty">
        <div class="empty-icon">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" class="w-12 h-12">
            <path fill-rule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm8.706-1.442c1.146-.573 2.437.463 2.126 1.706l-.709 2.836.042-.02a.75.75 0 01.67 1.34l-.04.022c-1.147.573-2.438-.463-2.127-1.706l.71-2.836-.042.02a.75.75 0 11-.671-1.34l.041-.022zM12 9a.75.75 0 100-1.5.75.75 0 000 1.5z" clip-rule="evenodd" />
          </svg>
        </div>
        <h3 class="empty-title">{{ emptyTitle || '暂无数据' }}</h3>
        <p class="empty-message">{{ emptyMessage || '没有找到相关内容' }}</p>
        <slot name="empty-action"></slot>
      </slot>
    </div>
    
    <!-- 正常内容 -->
    <div v-else>
      <slot></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue'

interface Props {
  loading?: boolean;
  error?: string | null;
  empty?: boolean;
  type?: 'ai' | 'map' | 'spinner' | 'skeleton';
  lines?: number;
  loadingText?: string;
  errorTitle?: string;
  errorMessage?: string;
  emptyTitle?: string;
  emptyMessage?: string;
  retryable?: boolean;
  progress?: number;
}

const props = withDefaults(defineProps<Props>(), {
  loading: false,
  error: null,
  empty: false,
  type: 'spinner',
  lines: 5,
  loadingText: '加载中...',
  retryable: true,
  progress: 0
});

defineEmits(['retry']);

// AI加载文本根据进度变化
const aiLoadingText = computed(() => {
  if (props.progress < 30) return 'AI正在思考...'
  if (props.progress < 70) return '正在分析地点信息...'
  return '即将完成...'
})
</script>

<style scoped>
.loading-container,
.error-container,
.empty-container {
  @apply flex flex-col items-center justify-center py-8 text-center;
}

.spinner-container {
  @apply flex flex-col items-center;
}

.spinner {
  @apply w-10 h-10 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin;
}

.loading-text {
  @apply mt-4 text-sm text-gray-600;
}

.skeleton-container {
  @apply w-full space-y-2 animate-pulse;
}

.skeleton-line {
  @apply bg-gray-200 rounded;
  height: 1rem;
}

.error-icon,
.empty-icon {
  @apply text-gray-400 mb-4;
}

.error-title,
.empty-title {
  @apply text-lg font-medium text-gray-900 mb-2;
}

.error-message,
.empty-message {
  @apply text-sm text-gray-500 mb-4 max-w-xs mx-auto;
}

.retry-button {
  @apply px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors;
}

/* AI加载样式 */
.ai-loading {
  @apply flex flex-col items-center;
}

.loading-spinner {
  width: 40px;
  height: 40px;
  border: 3px solid #f3f3f3;
  border-top: 3px solid #3498db;
  border-radius: 50%;
  animation: spin 1s linear infinite;
}

.progress-bar {
  width: 200px;
  height: 4px;
  background: #f0f0f0;
  border-radius: 2px;
  margin-top: 10px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #3498db, #2ecc71);
  transition: width 0.3s ease;
}

/* 地图加载样式 */
.map-loading {
  @apply flex flex-col items-center;
}

.map-skeleton {
  width: 300px;
  height: 200px;
  background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
  background-size: 200% 100%;
  animation: skeleton-loading 1.5s infinite;
  border-radius: 8px;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}

@keyframes skeleton-loading {
  0% { background-position: 200% 0; }
  100% { background-position: -200% 0; }
}
</style>
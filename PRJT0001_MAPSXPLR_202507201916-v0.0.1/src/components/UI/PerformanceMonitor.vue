<template>
  <div v-if="isDev && isVisible" class="performance-monitor">
    <div class="monitor-header">
      <h4>⚡ 性能监控</h4>
      <button @click="isVisible = false">×</button>
    </div>
    
    <div class="metrics">
      <div class="metric">
        <span class="label">FPS:</span>
        <span class="value" :class="{ warning: fps < 30, error: fps < 15 }">
          {{ fps.toFixed(1) }}
        </span>
      </div>
      
      <div class="metric">
        <span class="label">内存:</span>
        <span class="value">{{ memoryUsage }}MB</span>
      </div>
      
      <div class="metric">
        <span class="label">DOM节点:</span>
        <span class="value">{{ domNodes }}</span>
      </div>
      
      <div class="metric">
        <span class="label">渲染时间:</span>
        <span class="value">{{ renderTime.toFixed(2) }}ms</span>
      </div>
    </div>
    
    <div class="chart">
      <canvas ref="chartCanvas" width="200" height="60"></canvas>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted } from 'vue'

const isDev = import.meta.env.DEV
const isVisible = ref(true)
const fps = ref(60)
const memoryUsage = ref(0)
const domNodes = ref(0)
const renderTime = ref(0)
const chartCanvas = ref<HTMLCanvasElement>()

let animationId: number
let lastTime = 0
let frameCount = 0
let fpsHistory: number[] = []

const updateMetrics = (currentTime: number) => {
  frameCount++
  
  if (currentTime - lastTime >= 1000) {
    fps.value = frameCount
    frameCount = 0
    lastTime = currentTime
    
    // 更新其他指标
    updateMemoryUsage()
    updateDOMNodes()
    updateRenderTime()
    
    // 更新图表
    updateChart()
  }
  
  animationId = requestAnimationFrame(updateMetrics)
}

const updateMemoryUsage = () => {
  if ('memory' in performance) {
    const memory = (performance as any).memory
    memoryUsage.value = Math.round(memory.usedJSHeapSize / 1024 / 1024)
  }
}

const updateDOMNodes = () => {
  domNodes.value = document.querySelectorAll('*').length
}

const updateRenderTime = () => {
  const start = performance.now()
  requestAnimationFrame(() => {
    renderTime.value = performance.now() - start
  })
}

const updateChart = () => {
  if (!chartCanvas.value) return
  
  fpsHistory.push(fps.value)
  if (fpsHistory.length > 50) {
    fpsHistory.shift()
  }
  
  const ctx = chartCanvas.value.getContext('2d')
  if (!ctx) return
  
  ctx.clearRect(0, 0, 200, 60)
  
  // 绘制FPS曲线
  ctx.strokeStyle = fps.value >= 30 ? '#10b981' : fps.value >= 15 ? '#f59e0b' : '#ef4444'
  ctx.lineWidth = 2
  ctx.beginPath()
  
  fpsHistory.forEach((value, index) => {
    const x = (index / (fpsHistory.length - 1)) * 200
    const y = 60 - (value / 60) * 60
    
    if (index === 0) {
      ctx.moveTo(x, y)
    } else {
      ctx.lineTo(x, y)
    }
  })
  
  ctx.stroke()
  
  // 绘制基准线
  ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)'
  ctx.lineWidth = 1
  ctx.setLineDash([2, 2])
  
  // 60 FPS线
  ctx.beginPath()
  ctx.moveTo(0, 0)
  ctx.lineTo(200, 0)
  ctx.stroke()
  
  // 30 FPS线
  ctx.beginPath()
  ctx.moveTo(0, 30)
  ctx.lineTo(200, 30)
  ctx.stroke()
  
  ctx.setLineDash([])
}

onMounted(() => {
  if (isDev) {
    animationId = requestAnimationFrame(updateMetrics)
  }
})

onUnmounted(() => {
  if (animationId) {
    cancelAnimationFrame(animationId)
  }
})
</script>

<style scoped>
.performance-monitor {
  position: fixed;
  top: 20px;
  left: 20px;
  background: rgba(0, 0, 0, 0.9);
  color: white;
  padding: 15px;
  border-radius: 8px;
  z-index: 9999;
  font-size: 12px;
  min-width: 220px;
  backdrop-filter: blur(10px);
}

.monitor-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 10px;
}

.monitor-header button {
  background: none;
  border: none;
  color: white;
  cursor: pointer;
  font-size: 16px;
}

.metrics {
  margin-bottom: 10px;
}

.metric {
  display: flex;
  justify-content: space-between;
  margin-bottom: 5px;
}

.value {
  font-weight: bold;
}

.value.warning {
  color: #f59e0b;
}

.value.error {
  color: #ef4444;
}

.chart {
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 4px;
}
</style>
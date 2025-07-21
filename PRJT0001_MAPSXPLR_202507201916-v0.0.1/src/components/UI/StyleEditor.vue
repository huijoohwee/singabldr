<template>
  <div v-if="isDev" class="style-editor">
    <div class="editor-header">
      <h3>🎨 实时样式编辑器</h3>
      <button @click="toggleEditor">{{ isOpen ? '收起' : '展开' }}</button>
    </div>
    
    <div v-if="isOpen" class="editor-content">
      <div class="selector-input">
        <label>选择器:</label>
        <input v-model="currentSelector" placeholder=".timeline-item" />
      </div>
      
      <div class="style-controls">
        <div class="control-group">
          <label>背景色:</label>
          <input type="color" v-model="styles.backgroundColor" @input="applyStyles" />
        </div>
        
        <div class="control-group">
          <label>文字颜色:</label>
          <input type="color" v-model="styles.color" @input="applyStyles" />
        </div>
        
        <div class="control-group">
          <label>内边距:</label>
          <input type="range" min="0" max="50" v-model="styles.padding" @input="applyStyles" />
          <span>{{ styles.padding }}px</span>
        </div>
        
        <div class="control-group">
          <label>圆角:</label>
          <input type="range" min="0" max="30" v-model="styles.borderRadius" @input="applyStyles" />
          <span>{{ styles.borderRadius }}px</span>
        </div>
        
        <div class="control-group">
          <label>阴影:</label>
          <select v-model="styles.boxShadow" @change="applyStyles">
            <option value="none">无</option>
            <option value="0 2px 4px rgba(0,0,0,0.1)">轻微</option>
            <option value="0 4px 8px rgba(0,0,0,0.15)">中等</option>
            <option value="0 8px 16px rgba(0,0,0,0.2)">强烈</option>
          </select>
        </div>
      </div>
      
      <div class="actions">
        <button @click="exportStyles">导出CSS</button>
        <button @click="resetStyles">重置</button>
      </div>
      
      <div v-if="exportedCSS" class="exported-css">
        <h4>生成的CSS:</h4>
        <pre>{{ exportedCSS }}</pre>
        <button @click="copyToClipboard">复制</button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, reactive } from 'vue'

const isDev = import.meta.env.DEV
const isOpen = ref(false)
const currentSelector = ref('.timeline-item')
const exportedCSS = ref('')

const styles = reactive({
  backgroundColor: '#374151',
  color: '#ffffff',
  padding: 16,
  borderRadius: 8,
  boxShadow: '0 4px 8px rgba(0,0,0,0.15)'
})

const toggleEditor = () => {
  isOpen.value = !isOpen.value
}

const applyStyles = () => {
  const elements = document.querySelectorAll(currentSelector.value)
  elements.forEach(el => {
    Object.assign(el.style, {
      backgroundColor: styles.backgroundColor,
      color: styles.color,
      padding: `${styles.padding}px`,
      borderRadius: `${styles.borderRadius}px`,
      boxShadow: styles.boxShadow
    })
  })
}

const exportStyles = () => {
  exportedCSS.value = `${currentSelector.value} {
  background-color: ${styles.backgroundColor};
  color: ${styles.color};
  padding: ${styles.padding}px;
  border-radius: ${styles.borderRadius}px;
  box-shadow: ${styles.boxShadow};
}`
}

const resetStyles = () => {
  const elements = document.querySelectorAll(currentSelector.value)
  elements.forEach(el => {
    el.style.cssText = ''
  })
}

const copyToClipboard = async () => {
  try {
    await navigator.clipboard.writeText(exportedCSS.value)
    alert('CSS已复制到剪贴板')
  } catch (err) {
    console.error('复制失败:', err)
  }
}
</script>

<style scoped>
.style-editor {
  position: fixed;
  bottom: 20px;
  left: 20px;
  background: rgba(0, 0, 0, 0.95);
  color: white;
  border-radius: 12px;
  padding: 15px;
  z-index: 9999;
  max-width: 300px;
  backdrop-filter: blur(10px);
}

.editor-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.control-group {
  margin-bottom: 12px;
}

.control-group label {
  display: block;
  margin-bottom: 4px;
  font-size: 12px;
}

.control-group input,
.control-group select {
  width: 100%;
  padding: 6px;
  border: none;
  border-radius: 4px;
  background: rgba(255, 255, 255, 0.1);
  color: white;
}

.actions {
  display: flex;
  gap: 8px;
  margin-top: 15px;
}

.actions button {
  flex: 1;
  padding: 8px;
  background: #3b82f6;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.exported-css {
  margin-top: 15px;
  padding: 10px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 6px;
}

.exported-css pre {
  font-size: 11px;
  white-space: pre-wrap;
  margin: 8px 0;
}
</style>
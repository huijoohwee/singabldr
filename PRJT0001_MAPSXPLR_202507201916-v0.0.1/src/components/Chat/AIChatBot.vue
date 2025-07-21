<template>
  <div class="ai-chatbot">
    <!-- 聊天标题 -->
    <div class="chat-header p-4 bg-blue-50 border-b">
      <h3 class="text-lg font-semibold text-blue-800 flex items-center">
        <el-icon class="mr-2"><ChatDotRound /></el-icon>
        AI地图助手
      </h3>
      <p class="text-sm text-blue-600 mt-1">智能推荐地点，规划最佳路线</p>
    </div>

    <!-- 聊天消息区域 -->
    <div class="chat-messages h-96 overflow-y-auto p-4 space-y-4" ref="messagesContainer">
      <div v-for="message in chatStore.messages" :key="message.id" 
           :class="['message', message.role === 'user' ? 'user-message' : 'ai-message']">
        <div class="message-content p-3 rounded-lg max-w-xs">
          <div class="message-text" v-html="formatMessage(message.content)"></div>
          <div class="message-time text-xs opacity-70 mt-1">
            {{ formatTime(message.timestamp) }}
          </div>
        </div>
      </div>
      
      <!-- AI思考中状态 -->
      <div v-if="chatStore.isLoading" class="ai-message">
        <div class="message-content p-3 rounded-lg bg-gray-100">
          <div class="flex items-center space-x-2">
            <div class="animate-spin rounded-full h-4 w-4 border-b-2 border-blue-500"></div>
            <span class="text-sm text-gray-600">AI正在思考...</span>
          </div>
        </div>
      </div>
    </div>

    <!-- 快捷操作按钮 -->
    <div class="quick-actions p-3 border-t bg-gray-50">
      <div class="flex flex-wrap gap-2">
        <el-button size="small" @click="sendQuickMessage('推荐附近的美食')">
          🍽️ 推荐美食
        </el-button>
        <el-button size="small" @click="sendQuickMessage('找个安静的咖啡厅')">
          ☕ 找咖啡厅
        </el-button>
        <el-button size="small" @click="sendQuickMessage('规划一日游路线')">
          🗺️ 规划路线
        </el-button>
        <el-button size="small" @click="sendQuickMessage('附近有什么景点')">
          🏛️ 找景点
        </el-button>
      </div>
    </div>

    <!-- 输入区域 -->
    <div class="chat-input p-4 border-t">
      <div class="flex space-x-2">
        <el-input
          v-model="currentMessage"
          placeholder="询问AI助手，比如：推荐附近的餐厅"
          @keyup.enter="sendMessage"
          :disabled="chatStore.isLoading"
          class="flex-1"
        />
        <el-button 
          type="primary" 
          @click="sendMessage"
          :loading="chatStore.isLoading"
          :disabled="!currentMessage.trim()"
        >
          发送
        </el-button>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, nextTick, onMounted } from 'vue'
import { ElButton, ElInput, ElIcon, ElMessage } from 'element-plus'
import { ChatDotRound } from '@element-plus/icons-vue'
import { useChatStore } from '../../stores/chat'
import { useMapStore } from '../../stores/map'

const chatStore = useChatStore()
const mapStore = useMapStore()
const currentMessage = ref('')
const messagesContainer = ref<HTMLElement>()

// 发送消息
const sendMessage = async () => {
  if (!currentMessage.value.trim()) return
  
  const message = currentMessage.value.trim()
  currentMessage.value = ''
  
  try {
    await chatStore.sendMessage(message, {
      currentLocation: mapStore.currentLocation,
      locations: mapStore.locations,
      mapCenter: mapStore.mapCenter
    })
    
    // 滚动到底部
    await nextTick()
    scrollToBottom()
  } catch (error) {
    ElMessage.error('发送消息失败，请重试')
  }
}

// 发送快捷消息
const sendQuickMessage = (message: string) => {
  currentMessage.value = message
  sendMessage()
}

// 格式化消息内容
const formatMessage = (content: string) => {
  return content
    .replace(/\n/g, '<br>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
}

// 格式化时间
const formatTime = (timestamp: string) => {
  return new Date(timestamp).toLocaleTimeString('zh-CN', {
    hour: '2-digit',
    minute: '2-digit'
  })
}

// 滚动到底部
const scrollToBottom = () => {
  if (messagesContainer.value) {
    messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
  }
}

// 组件挂载时发送欢迎消息
onMounted(() => {
  if (chatStore.messages.length === 0) {
    chatStore.addMessage({
      id: Date.now(),
      role: 'assistant',
      content: '👋 你好！我是AI地图助手，可以帮你：\n\n🔍 **智能推荐地点** - 根据你的需求推荐餐厅、景点、咖啡厅等\n🗺️ **规划最佳路线** - 为你规划高效的出行路线\n📍 **解答位置问题** - 回答关于地点、交通、周边设施的问题\n\n请告诉我你想去哪里或想做什么？',
      timestamp: new Date().toISOString()
    })
  }
})
</script>

<style scoped>
.ai-chatbot {
  @apply bg-white rounded-lg shadow-lg overflow-hidden;
}

.user-message {
  @apply flex justify-end;
}

.user-message .message-content {
  @apply bg-blue-500 text-white;
}

.ai-message {
  @apply flex justify-start;
}

.ai-message .message-content {
  @apply bg-gray-100 text-gray-800;
}

.message-content {
  @apply max-w-sm;
}

.chat-messages {
  background: linear-gradient(to bottom, #f8fafc, #ffffff);
}

.quick-actions {
  @apply bg-gradient-to-r from-blue-50 to-indigo-50;
}
</style>
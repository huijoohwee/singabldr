import { defineStore } from 'pinia'
import { ref } from 'vue'

export interface ChatMessage {
  id: number
  role: 'user' | 'assistant'
  content: string
  timestamp: string
}

export interface ChatContext {
  currentLocation?: { lat: number; lng: number }
  locations?: any[]
  mapCenter?: { lat: number; lng: number }
}

export const useChatStore = defineStore('chat', () => {
  const messages = ref<ChatMessage[]>([])
  const isLoading = ref(false)
  const apiEndpoint = ref('http://localhost:11434/v1/chat/completions')
  
  // 添加消息
  const addMessage = (message: ChatMessage) => {
    messages.value.push(message)
  }
  
  // 发送消息
  const sendMessage = async (content: string, context?: ChatContext) => {
    // 添加用户消息
    const userMessage: ChatMessage = {
      id: Date.now(),
      role: 'user',
      content,
      timestamp: new Date().toISOString()
    }
    addMessage(userMessage)
    
    isLoading.value = true
    
    try {
      // 构建上下文信息
      const contextInfo = buildContextInfo(context)
      const systemPrompt = `你是一个专业的地图AI助手，专门帮助用户发现有趣的地点和规划路线。

当前上下文：
${contextInfo}

请用友好、专业的语气回答用户问题。如果用户询问地点推荐，请提供具体的建议。如果涉及路线规划，请给出实用的建议。`

      // 调用AI API
      const response = await fetch(apiEndpoint.value, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          model: 'deepseek-r1:7b',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content }
          ],
          temperature: 0.7,
          max_tokens: 500
        })
      })
      
      if (!response.ok) {
        throw new Error(`API请求失败: ${response.status}`)
      }
      
      const data = await response.json()
      const aiResponse = data.choices[0]?.message?.content || '抱歉，我现在无法回答这个问题。'
      
      // 添加AI回复
      const aiMessage: ChatMessage = {
        id: Date.now() + 1,
        role: 'assistant',
        content: aiResponse,
        timestamp: new Date().toISOString()
      }
      addMessage(aiMessage)
      
    } catch (error) {
      console.error('AI API调用失败:', error)
      
      // 添加错误回复
      const errorMessage: ChatMessage = {
        id: Date.now() + 1,
        role: 'assistant',
        content: '抱歉，我现在遇到了一些技术问题。请稍后再试，或者尝试重新描述你的问题。',
        timestamp: new Date().toISOString()
      }
      addMessage(errorMessage)
      
      throw error
    } finally {
      isLoading.value = false
    }
  }
  
  // 构建上下文信息
  const buildContextInfo = (context?: ChatContext): string => {
    if (!context) return '暂无位置信息'
    
    let info = ''
    
    if (context.currentLocation) {
      info += `用户当前位置: ${context.currentLocation.lat.toFixed(4)}, ${context.currentLocation.lng.toFixed(4)}\n`
    }
    
    if (context.mapCenter) {
      info += `地图中心: ${context.mapCenter.lat.toFixed(4)}, ${context.mapCenter.lng.toFixed(4)}\n`
    }
    
    if (context.locations && context.locations.length > 0) {
      info += `已保存的地点数量: ${context.locations.length}\n`
      info += `最近的地点: ${context.locations.slice(-3).map(loc => loc.name).join(', ')}\n`
    }
    
    return info || '暂无位置信息'
  }
  
  // 清空聊天记录
  const clearMessages = () => {
    messages.value = []
  }
  
  // 设置API端点
  const setApiEndpoint = (endpoint: string) => {
    apiEndpoint.value = endpoint
  }
  
  return {
    messages,
    isLoading,
    apiEndpoint,
    addMessage,
    sendMessage,
    clearMessages,
    setApiEndpoint
  }
})

// 添加错误处理和重试机制
const sendMessage = async (content: string) => {
  if (isLoading.value) return
  
  isLoading.value = true
  progress.value = 0
  
  try {
    // 添加用户消息
    addMessage({
      id: Date.now().toString(),
      content,
      role: 'user',
      timestamp: new Date()
    })
    
    // 模拟进度更新
    const progressInterval = setInterval(() => {
      if (progress.value < 90) {
        progress.value += Math.random() * 20
      }
    }, 500)
    
    const response = await sendMessageWithRetry(content, 3)
    
    clearInterval(progressInterval)
    progress.value = 100
    
    // 添加AI响应
    addMessage({
      id: Date.now().toString(),
      content: response.content,
      role: 'assistant',
      timestamp: new Date()
    })
    
  } catch (error) {
    handleError(error)
  } finally {
    isLoading.value = false
    progress.value = 0
  }
}

// 重试机制
const sendMessageWithRetry = async (content: string, maxRetries: number): Promise<any> => {
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await callAIAPI(content)
    } catch (error) {
      if (i === maxRetries - 1) throw error
      await new Promise(resolve => setTimeout(resolve, 1000 * (i + 1)))
    }
  }
}

// 友好的错误处理
const handleError = (error: any) => {
  let errorMessage = '抱歉，出现了一些问题'
  
  if (error.code === 'RATE_LIMIT') {
    errorMessage = 'AI服务繁忙，请稍后再试'
  } else if (error.code === 'NETWORK_ERROR') {
    errorMessage = '网络连接异常，请检查网络设置'
  } else if (error.code === 'API_ERROR') {
    errorMessage = 'AI服务暂时不可用，我们正在修复'
  }
  
  addMessage({
    id: Date.now().toString(),
    content: errorMessage,
    role: 'system',
    timestamp: new Date(),
    isError: true
  })
}
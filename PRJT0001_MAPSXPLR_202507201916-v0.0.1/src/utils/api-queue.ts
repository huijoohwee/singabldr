class APIQueue {
  private queue: Array<() => Promise<any>> = []
  private processing = false
  private cache = new Map<string, { data: any, timestamp: number }>()
  private readonly CACHE_DURATION = 5 * 60 * 1000 // 5分钟
  
  async add<T>(key: string, apiCall: () => Promise<T>): Promise<T> {
    // 检查缓存
    const cached = this.cache.get(key)
    if (cached && Date.now() - cached.timestamp < this.CACHE_DURATION) {
      return cached.data
    }
    
    return new Promise((resolve, reject) => {
      this.queue.push(async () => {
        try {
          const result = await apiCall()
          this.cache.set(key, { data: result, timestamp: Date.now() })
          resolve(result)
        } catch (error) {
          reject(error)
        }
      })
      
      this.process()
    })
  }
  
  private async process() {
    if (this.processing || this.queue.length === 0) return
    
    this.processing = true
    
    while (this.queue.length > 0) {
      const task = this.queue.shift()
      if (task) {
        try {
          await task()
          // 限制请求频率
          await new Promise(resolve => setTimeout(resolve, 100))
        } catch (error) {
          console.error('API call failed:', error)
        }
      }
    }
    
    this.processing = false
  }
  
  clearCache() {
    this.cache.clear()
  }
}

export const apiQueue = new APIQueue()
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export interface Location {
  id: number
  name: string
  coordinates: [number, number]
  description?: string
  timestamp: string
  category?: string
  rating?: number
}

export interface TimelineItem {
  time: string
  title: string
  description: string
  duration: string
  locationId?: number
}

export const useLocationStore = defineStore('location', () => {
  // 状态
  const locations = ref<Location[]>([])
  const timelineItems = ref<TimelineItem[]>([])
  const currentLocation = ref<Location | null>(null)
  const selectedLocation = ref<Location | null>(null)

  // 计算属性
  const locationCount = computed(() => locations.value.length)
  const hasLocations = computed(() => locations.value.length > 0)

  // 方法
  const addLocation = (location: Omit<Location, 'id' | 'timestamp'>) => {
    const newLocation: Location = {
      ...location,
      id: Date.now(),
      timestamp: new Date().toISOString()
    }
    locations.value.push(newLocation)
    return newLocation
  }

  const removeLocation = (id: number) => {
    const index = locations.value.findIndex(loc => loc.id === id)
    if (index > -1) {
      locations.value.splice(index, 1)
      return true
    }
    return false
  }

  const updateLocation = (id: number, updates: Partial<Location>) => {
    const location = locations.value.find(loc => loc.id === id)
    if (location) {
      Object.assign(location, updates)
      return location
    }
    return null
  }

  const getLocationById = (id: number) => {
    return locations.value.find(loc => loc.id === id)
  }

  const setCurrentLocation = (location: Location | null) => {
    currentLocation.value = location
  }

  const setSelectedLocation = (location: Location | null) => {
    selectedLocation.value = location
  }

  // Timeline 相关方法
  const addTimelineItem = (item: TimelineItem) => {
    timelineItems.value.push(item)
  }

  const removeTimelineItem = (index: number) => {
    if (index >= 0 && index < timelineItems.value.length) {
      timelineItems.value.splice(index, 1)
    }
  }

  const updateTimelineItem = (index: number, updates: Partial<TimelineItem>) => {
    if (index >= 0 && index < timelineItems.value.length) {
      Object.assign(timelineItems.value[index], updates)
    }
  }

  const clearTimeline = () => {
    timelineItems.value = []
  }

  const generateTimelineFromLocations = () => {
    const items: TimelineItem[] = locations.value.map((location, index) => ({
      time: `${9 + index * 2}:00`,
      title: location.name,
      description: location.description || '探索这个精彩的地点',
      duration: '2小时',
      locationId: location.id
    }))
    timelineItems.value = items
  }

  // 初始化模拟数据
  const initializeMockData = () => {
    const mockLocations: Omit<Location, 'id' | 'timestamp'>[] = [
      {
        name: '天安门广场',
        coordinates: [116.3974, 39.9093],
        description: '中国的象征性地标',
        category: '历史景点',
        rating: 5
      },
      {
        name: '故宫博物院',
        coordinates: [116.3972, 39.9180],
        description: '明清两代的皇家宫殿',
        category: '历史景点',
        rating: 5
      },
      {
        name: '颐和园',
        coordinates: [116.2732, 39.9990],
        description: '清代皇家园林',
        category: '园林景点',
        rating: 4
      }
    ]

    mockLocations.forEach(loc => addLocation(loc))
    generateTimelineFromLocations()
  }

  return {
    // 状态
    locations,
    timelineItems,
    currentLocation,
    selectedLocation,
    
    // 计算属性
    locationCount,
    hasLocations,
    
    // 方法
    addLocation,
    removeLocation,
    updateLocation,
    getLocationById,
    setCurrentLocation,
    setSelectedLocation,
    
    // Timeline 方法
    addTimelineItem,
    removeTimelineItem,
    updateTimelineItem,
    clearTimeline,
    generateTimelineFromLocations,
    initializeMockData
  }
})
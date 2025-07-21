import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import type { Location } from './map'

export interface RouteSegment {
  start: Location
  end: Location
  distance: number
  duration: number
  geometry: number[][]
}

export interface RouteInfo {
  totalDistance: number
  totalDuration: number
  segments: RouteSegment[]
  waypoints: Location[]
  transportMode: string
}

export const useRouteStore = defineStore('route', () => {
  const currentRoute = ref<RouteInfo | null>(null)
  const routeHistory = ref<RouteInfo[]>([])
  const isOptimizing = ref(false)
  
  const routeInfo = computed(() => {
    if (!currentRoute.value) return null
    return {
      distance: (currentRoute.value.totalDistance / 1000).toFixed(1),
      duration: Math.round(currentRoute.value.totalDuration / 60),
      waypoints: currentRoute.value.waypoints.length
    }
  })
  
  const planRoute = async (locations: Location[], mode: string) => {
    // 调用路径规划API
    const response = await fetch('/api/route/plan', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ locations, mode })
    })
    
    const routeData = await response.json()
    currentRoute.value = routeData
    routeHistory.value.push(routeData)
  }
  
  const optimizeRoute = async () => {
    if (!currentRoute.value) return
    
    isOptimizing.value = true
    try {
      // 使用TSP算法优化路径
      const optimized = await optimizeTSP(currentRoute.value.waypoints)
      await planRoute(optimized, currentRoute.value.transportMode)
    } finally {
      isOptimizing.value = false
    }
  }
  
  const clearRoute = () => {
    currentRoute.value = null
  }
  
  return {
    currentRoute,
    routeHistory,
    isOptimizing,
    routeInfo,
    planRoute,
    optimizeRoute,
    clearRoute
  }
})
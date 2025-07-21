import * as turf from '@turf/turf';

// 地理工具函数
export const geoUtils = {
  // 计算两点间距离
  calculateDistance(lat1: number, lng1: number, lat2: number, lng2: number): number {
    const from = turf.point([lng1, lat1]);
    const to = turf.point([lng2, lat2]);
    return turf.distance(from, to, { units: 'kilometers' });
  },
  
  // 格式化坐标
  formatCoordinates(lat: number, lng: number): string {
    return `${lat.toFixed(6)}, ${lng.toFixed(6)}`;
  },
  
  // 验证坐标有效性
  isValidCoordinate(lat: number, lng: number): boolean {
    return lat >= -90 && lat <= 90 && lng >= -180 && lng <= 180;
  },
  
  // 计算路线总距离
  calculateRouteDistance(coordinates: [number, number][]): number {
    if (coordinates.length < 2) return 0;
    
    let totalDistance = 0;
    for (let i = 0; i < coordinates.length - 1; i++) {
      const [lng1, lat1] = coordinates[i];
      const [lng2, lat2] = coordinates[i + 1];
      totalDistance += this.calculateDistance(lat1, lng1, lat2, lng2);
    }
    
    return totalDistance;
  }
};

// 标记聚合优化
export const optimizeMarkers = (markers: Marker[], zoomLevel: number) => {
  if (markers.length < 50) return markers
  
  const clusterDistance = getClusterDistance(zoomLevel)
  const clusters: MarkerCluster[] = []
  const processed = new Set<string>()
  
  markers.forEach(marker => {
    if (processed.has(marker.id)) return
    
    const cluster = {
      center: marker.position,
      markers: [marker],
      id: `cluster-${marker.id}`
    }
    
    // 查找附近的标记
    markers.forEach(otherMarker => {
      if (processed.has(otherMarker.id) || marker.id === otherMarker.id) return
      
      const distance = calculateDistance(marker.position, otherMarker.position)
      if (distance < clusterDistance) {
        cluster.markers.push(otherMarker)
        processed.add(otherMarker.id)
      }
    })
    
    processed.add(marker.id)
    clusters.push(cluster)
  })
  
  return clusters
}

// 根据缩放级别确定聚合距离
const getClusterDistance = (zoomLevel: number): number => {
  if (zoomLevel < 10) return 0.1 // 100km
  if (zoomLevel < 13) return 0.01 // 10km
  if (zoomLevel < 16) return 0.001 // 1km
  return 0.0001 // 100m
}

// 虚拟化渲染
export const getVisibleMarkers = (markers: Marker[], bounds: LatLngBounds, maxMarkers = 100) => {
  const visibleMarkers = markers.filter(marker => 
    bounds.contains(marker.position)
  )
  
  if (visibleMarkers.length <= maxMarkers) {
    return visibleMarkers
  }
  
  // 按重要性排序并限制数量
  return visibleMarkers
    .sort((a, b) => (b.importance || 0) - (a.importance || 0))
    .slice(0, maxMarkers)
}
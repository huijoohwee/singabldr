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
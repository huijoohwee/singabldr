// GPX相关类型定义
export interface GPXWaypoint {
  lat: number
  lon: number
  name?: string
  desc?: string
  type?: string
  time?: string
}

export interface GPXTrackPoint {
  lat: number
  lon: number
  ele?: number
  time?: string
}

export interface GPXTrackSegment {
  points: GPXTrackPoint[]
}

export interface GPXTrack {
  name?: string
  segments: GPXTrackSegment[]
}

export interface GPXData {
  waypoints: GPXWaypoint[]
  tracks: GPXTrack[]
  routes: any[]
  metadata?: {
    name?: string
    desc?: string
    time?: string
  }
}

// 扩展toGeoJSON模块类型
declare module '@tmcw/togeojson' {
  export function gpx(doc: Document): GeoJSON.FeatureCollection
  export function kml(doc: Document): GeoJSON.FeatureCollection
}
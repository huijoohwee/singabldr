import { defineStore } from 'pinia'
import { ref } from 'vue'
import { useMapStore } from './map'
import * as toGeoJSON from '@tmcw/togeojson'
import { parseString } from 'xml2js'
import type { Location } from './map'

export const useDataStore = defineStore('data', () => {
  const lastSyncTime = ref<Date | null>(null)
  const autoSaveEnabled = ref(true)
  
  // 导出为GPX格式
  const convertToGPX = (data: any): string => {
    const locations = data.locations as Location[]
    
    let gpxContent = `<?xml version="1.0" encoding="UTF-8"?>
<gpx version="1.1" creator="MAPSXPLR" xmlns="http://www.topografix.com/GPX/1/1">
  <metadata>
    <name>MAPSXPLR Export</name>
    <time>${new Date().toISOString()}</time>
  </metadata>
`
    
    // 添加航点
    locations.forEach(location => {
      gpxContent += `  <wpt lat="${location.coordinates[0]}" lon="${location.coordinates[1]}">
`
      gpxContent += `    <name><![CDATA[${location.name}]]></name>
`
      if (location.description) {
        gpxContent += `    <desc><![CDATA[${location.description}]]></desc>
`
      }
      if (location.category) {
        gpxContent += `    <type>${location.category}</type>
`
      }
      gpxContent += `    <time>${location.timestamp}</time>
`
      gpxContent += `  </wpt>
`
    })
    
    gpxContent += `</gpx>`
    return gpxContent
  }
  
  // 解析GPX文件（使用toGeoJSON）
  const parseGPX = (gpxString: string): { locations: Location[] } => {
    try {
      // 创建DOM解析器
      const parser = new DOMParser()
      const gpxDoc = parser.parseFromString(gpxString, 'text/xml')
      
      // 转换为GeoJSON
      const geoJSON = toGeoJSON.gpx(gpxDoc)
      const locations: Location[] = []
      
      // 解析特征点
      geoJSON.features.forEach((feature, index) => {
        if (feature.geometry.type === 'Point') {
          const [lon, lat] = feature.geometry.coordinates
          locations.push({
            id: Date.now() + index,
            name: feature.properties?.name || `位置 ${index + 1}`,
            coordinates: [lat, lon],
            description: feature.properties?.desc || feature.properties?.description,
            timestamp: feature.properties?.time || new Date().toISOString(),
            category: feature.properties?.type
          })
        } else if (feature.geometry.type === 'LineString') {
          // 处理轨迹线
          feature.geometry.coordinates.forEach((coord, coordIndex) => {
            const [lon, lat] = coord
            locations.push({
              id: Date.now() + locations.length + coordIndex,
              name: `轨迹点 ${coordIndex + 1}`,
              coordinates: [lat, lon],
              timestamp: new Date().toISOString()
            })
          })
        }
      })
      
      return { locations }
    } catch (error) {
      console.error('GPX解析失败:', error)
      throw new Error('GPX文件格式不正确')
    }
  }
  
  // 自定义GPX解析器（备用方案）
  const parseGPXCustom = async (gpxString: string): Promise<{ locations: Location[] }> => {
    return new Promise((resolve, reject) => {
      parseString(gpxString, (err, result) => {
        if (err) {
          reject(new Error('GPX文件解析失败'))
          return
        }
        
        const locations: Location[] = []
        
        try {
          // 解析航点
          const waypoints = result?.gpx?.wpt || []
          waypoints.forEach((wpt: any, index: number) => {
            locations.push({
              id: Date.now() + index,
              name: wpt.name?.[0] || `航点 ${index + 1}`,
              coordinates: [parseFloat(wpt.$.lat), parseFloat(wpt.$.lon)],
              description: wpt.desc?.[0],
              timestamp: wpt.time?.[0] || new Date().toISOString(),
              category: wpt.type?.[0]
            })
          })
          
          // 解析轨迹
          const tracks = result?.gpx?.trk || []
          tracks.forEach((track: any) => {
            const segments = track.trkseg || []
            segments.forEach((segment: any) => {
              const points = segment.trkpt || []
              points.forEach((point: any, index: number) => {
                locations.push({
                  id: Date.now() + locations.length + index,
                  name: `轨迹点 ${index + 1}`,
                  coordinates: [parseFloat(point.$.lat), parseFloat(point.$.lon)],
                  timestamp: point.time?.[0] || new Date().toISOString()
                })
              })
            })
          })
          
          resolve({ locations })
        } catch (parseError) {
          reject(new Error('GPX数据解析失败'))
        }
      })
    })
  }
  
  // 导出为KML格式
  const convertToKML = (data: any): string => {
    const locations = data.locations as Location[]
    
    let kmlContent = `<?xml version="1.0" encoding="UTF-8"?>
<kml xmlns="http://www.opengis.net/kml/2.2">
  <Document>
    <name>MAPSXPLR Export</name>
    <description>Exported from MAPSXPLR on ${new Date().toISOString()}</description>
`
    
    locations.forEach(location => {
      kmlContent += `    <Placemark>
`
      kmlContent += `      <name><![CDATA[${location.name}]]></name>
`
      if (location.description) {
        kmlContent += `      <description><![CDATA[${location.description}]]></description>
`
      }
      kmlContent += `      <TimeStamp><when>${location.timestamp}</when></TimeStamp>
`
      kmlContent += `      <Point>
`
      kmlContent += `        <coordinates>${location.coordinates[1]},${location.coordinates[0]},0</coordinates>
`
      kmlContent += `      </Point>
`
      kmlContent += `    </Placemark>
`
    })
    
    kmlContent += `  </Document>
</kml>`
    return kmlContent
  }
  
  // 解析KML文件
  const parseKML = async (kmlString: string): Promise<{ locations: Location[] }> => {
    return new Promise((resolve, reject) => {
      parseString(kmlString, (err, result) => {
        if (err) {
          reject(new Error('KML文件解析失败'))
          return
        }
        
        const locations: Location[] = []
        
        try {
          const placemarks = result?.kml?.Document?.[0]?.Placemark || []
          
          placemarks.forEach((placemark: any, index: number) => {
            const coordinates = placemark.Point?.[0]?.coordinates?.[0]
            if (coordinates) {
              const [lon, lat, alt] = coordinates.split(',').map(Number)
              locations.push({
                id: Date.now() + index,
                name: placemark.name?.[0] || `位置 ${index + 1}`,
                coordinates: [lat, lon],
                description: placemark.description?.[0],
                timestamp: placemark.TimeStamp?.[0]?.when?.[0] || new Date().toISOString()
              })
            }
          })
          
          resolve({ locations })
        } catch (parseError) {
          reject(new Error('KML数据解析失败'))
        }
      })
    })
  }
  
  // 下载文件辅助函数
  const downloadFile = (content: string, filename: string, mimeType: string) => {
    const blob = new Blob([content], { type: mimeType })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = filename
    link.style.display = 'none'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
  }
  
  // 计算存储使用量
  const getStorageUsage = (): string => {
    const mapStore = useMapStore()
    const dataSize = JSON.stringify({
      locations: mapStore.locations
    }).length
    return (dataSize / 1024 / 1024).toFixed(2)
  }
  
  // 计算总距离
  const calculateTotalDistance = (): string => {
    const mapStore = useMapStore()
    let totalDistance = 0
    
    for (let i = 0; i < mapStore.locations.length - 1; i++) {
      const loc1 = mapStore.locations[i]
      const loc2 = mapStore.locations[i + 1]
      
      // 使用Haversine公式计算距离
      const R = 6371 // 地球半径（公里）
      const dLat = (loc2.coordinates[0] - loc1.coordinates[0]) * Math.PI / 180
      const dLon = (loc2.coordinates[1] - loc1.coordinates[1]) * Math.PI / 180
      const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
                Math.cos(loc1.coordinates[0] * Math.PI / 180) * Math.cos(loc2.coordinates[0] * Math.PI / 180) *
                Math.sin(dLon/2) * Math.sin(dLon/2)
      const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a))
      totalDistance += R * c
    }
    
    return totalDistance.toFixed(1)
  }
  
  // 导出数据
  const exportData = (format: 'json' | 'gpx' | 'kml') => {
    const mapStore = useMapStore()
    
    const data = {
      locations: mapStore.locations,
      exportTime: new Date().toISOString(),
      version: '1.0.0'
    }
    
    let content: string
    let filename: string
    let mimeType: string
    
    const timestamp = new Date().toISOString().slice(0, 19).replace(/[:-]/g, '')
    
    switch (format) {
      case 'json':
        content = JSON.stringify(data, null, 2)
        filename = `mapsxplr-data-${timestamp}.json`
        mimeType = 'application/json'
        break
      case 'gpx':
        content = convertToGPX(data)
        filename = `mapsxplr-data-${timestamp}.gpx`
        mimeType = 'application/gpx+xml'
        break
      case 'kml':
        content = convertToKML(data)
        filename = `mapsxplr-data-${timestamp}.kml`
        mimeType = 'application/vnd.google-earth.kml+xml'
        break
    }
    
    downloadFile(content, filename, mimeType)
  }
  
  // 导入数据
  const importData = async (file: File) => {
    const text = await file.text()
    const mapStore = useMapStore()
    
    try {
      if (file.name.endsWith('.json')) {
        const data = JSON.parse(text)
        if (data.locations && Array.isArray(data.locations)) {
          mapStore.locations = data.locations
        } else {
          throw new Error('JSON文件格式不正确')
        }
      } else if (file.name.endsWith('.gpx')) {
        const data = parseGPX(text)
        mapStore.locations = data.locations
      } else if (file.name.endsWith('.kml')) {
        const data = await parseKML(text)
        mapStore.locations = data.locations
      } else {
        throw new Error('不支持的文件格式')
      }
      
      return true
    } catch (error) {
      console.error('数据导入失败:', error)
      throw error
    }
  }
  
  return {
    lastSyncTime,
    autoSaveEnabled,
    exportData,
    importData,
    convertToGPX,
    convertToKML,
    parseGPX,
    parseKML: parseKML,
    getStorageUsage,
    calculateTotalDistance
  }
})
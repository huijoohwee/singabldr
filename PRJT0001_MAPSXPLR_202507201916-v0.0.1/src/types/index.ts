// 位置相关类型
export interface Location {
  id: string;
  name: string;
  description?: string;
  latitude: number;
  longitude: number;
  category?: string;
  tags?: string[];
  createdAt: Date;
  updatedAt: Date;
}

// 路线相关类型
export interface Route {
  id: string;
  name: string;
  description?: string;
  coordinates: [number, number][];
  distance: number;
  estimatedTime?: number;
  difficulty?: 'easy' | 'medium' | 'hard';
  createdAt: Date;
}

// 聊天消息类型
export interface ChatMessage {
  id: string;
  content: string;
  role: 'user' | 'assistant';
  timestamp: Date;
  context?: any;
}

// API响应类型
export interface APIResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
  timestamp: string;
}

// 地图视图类型
export type MapViewMode = 'normal' | 'satellite' | 'terrain';

// 数据导出格式
export type ExportFormat = 'json' | 'gpx' | 'kml';
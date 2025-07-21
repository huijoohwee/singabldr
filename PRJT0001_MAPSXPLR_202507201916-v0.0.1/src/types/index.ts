// 位置相关类型
// 扩展位置类型定义
export interface Location {
  id: string;
  name: string;
  description?: string;
  latitude: number;
  longitude: number;
  category?: LocationCategory;
  tags?: string[];
  rating?: number;
  
  // 新增丰富信息字段
  address?: string;
  phone?: string;
  website?: string;
  openingHours?: OpeningHours;
  priceRange?: PriceRange;
  images?: LocationImage[];
  reviews?: Review[];
  amenities?: string[];
  accessibility?: AccessibilityInfo;
  
  // 元数据
  createdAt: Date;
  updatedAt: Date;
  visitedAt?: Date;
  isFavorite?: boolean;
  isVisited?: boolean;
}

export interface LocationImage {
  id: string;
  url: string;
  caption?: string;
  isPrimary?: boolean;
}

export interface Review {
  id: string;
  rating: number;
  comment: string;
  author?: string;
  date: Date;
}

export interface OpeningHours {
  monday?: TimeSlot[];
  tuesday?: TimeSlot[];
  wednesday?: TimeSlot[];
  thursday?: TimeSlot[];
  friday?: TimeSlot[];
  saturday?: TimeSlot[];
  sunday?: TimeSlot[];
}

export interface TimeSlot {
  open: string; // "09:00"
  close: string; // "18:00"
}

export type LocationCategory = 
  | '餐厅' | '咖啡厅' | '景点' | '博物馆' | '公园' 
  | '酒店' | '购物' | '交通' | '医疗' | '教育' 
  | '娱乐' | '运动' | '其他';

export type PriceRange = '免费' | '经济' | '中等' | '昂贵' | '奢华';

export interface AccessibilityInfo {
  wheelchairAccessible?: boolean;
  hasElevator?: boolean;
  hasParking?: boolean;
  petFriendly?: boolean;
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
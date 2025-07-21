import { defineStore } from 'pinia';
import { ref, computed } from 'vue';

export interface Location {
  id: number;
  name: string;
  coordinates: [number, number];
  description?: string;
  timestamp: string;
  category?: string;
  rating?: number;
}

export interface MapState {
  currentLocation: { lat: number; lng: number } | null;
  selectedLocation: Location | null;
  mapInstance: any;
  zoom: number;
  center: { lat: number; lng: number };
  viewMode: 'street' | 'satellite';
}

export const useMapStore = defineStore('map', () => {
  // 状态
  const locations = ref<Location[]>([]);
  const markers = ref<any[]>([]);
  const currentLocation = ref<{ lat: number; lng: number } | null>(null);
  const selectedLocation = ref<Location | null>(null);
  const mapInstance = ref<any>(null);
  const zoom = ref(13);
  const center = ref({ lat: 39.9042, lng: 116.4074 });
  const viewMode = ref<'street' | 'satellite'>('street');
  const isLoading = ref(false);
  
  // 计算属性
  const totalLocations = computed(() => locations.value.length);
  const hasLocations = computed(() => locations.value.length > 0);
  const favoriteLocations = computed(() => 
    locations.value.filter(loc => loc.rating && loc.rating >= 4)
  );
  
  // 方法
  const addLocation = (location: Omit<Location, 'id' | 'timestamp'>) => {
    const newLocation: Location = {
      ...location,
      id: Date.now(),
      timestamp: new Date().toISOString()
    };
    locations.value.push(newLocation);
    return newLocation;
  };
  
  const removeLocation = (id: number) => {
    const index = locations.value.findIndex(loc => loc.id === id);
    if (index > -1) {
      locations.value.splice(index, 1);
      return true;
    }
    return false;
  };
  
  const updateLocation = (id: number, updates: Partial<Location>) => {
    const location = locations.value.find(loc => loc.id === id);
    if (location) {
      Object.assign(location, updates);
      return location;
    }
    return null;
  };
  
  const clearLocations = () => {
    locations.value = [];
    markers.value = [];
  };
  
  const setCurrentLocation = (location: { lat: number; lng: number }) => {
    currentLocation.value = location;
  };
  
  const setSelectedLocation = (location: Location | null) => {
    selectedLocation.value = location;
  };
  
  const setMap = (map: any) => {
    mapInstance.value = map;
  };
  
  const updateMapState = (newState: Partial<MapState>) => {
    if (newState.zoom !== undefined) zoom.value = newState.zoom;
    if (newState.center) center.value = newState.center;
    if (newState.viewMode) viewMode.value = newState.viewMode;
  };
  
  const getLocationById = (id: number) => {
    return locations.value.find(loc => loc.id === id);
  };
  
  const getLocationsByCategory = (category: string) => {
    return locations.value.filter(loc => loc.category === category);
  };
  
  const searchLocations = (query: string) => {
    const lowercaseQuery = query.toLowerCase();
    return locations.value.filter(loc => 
      loc.name.toLowerCase().includes(lowercaseQuery) ||
      loc.description?.toLowerCase().includes(lowercaseQuery)
    );
  };
  
  return {
    // 状态
    locations,
    markers,
    currentLocation,
    selectedLocation,
    mapInstance,
    zoom,
    center,
    viewMode,
    isLoading,
    
    // 计算属性
    totalLocations,
    hasLocations,
    favoriteLocations,
    
    // 方法
    addLocation,
    removeLocation,
    updateLocation,
    clearLocations,
    setCurrentLocation,
    setSelectedLocation,
    setMap,
    updateMapState,
    getLocationById,
    getLocationsByCategory,
    searchLocations
  };
});
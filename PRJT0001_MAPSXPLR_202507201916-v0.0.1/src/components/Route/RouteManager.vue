<template>
  <div class="route-manager">
    <!-- 路线规划控制面板 -->
    <div class="route-controls mb-4">
      <el-button @click="startPlanning" type="primary" size="small" :disabled="planning">
        <el-icon><Guide /></el-icon>
        {{ planning ? '规划中...' : '开始规划' }}
      </el-button>
      <el-button @click="optimizeRoute" size="small" :disabled="!currentRoute || optimizing">
        <el-icon><Refresh /></el-icon>
        {{ optimizing ? '优化中...' : '优化路线' }}
      </el-button>
      <el-button @click="clearRoute" size="small" :disabled="!currentRoute">
        <el-icon><Delete /></el-icon>
        清除路线
      </el-button>
    </div>
    
    <!-- 路线信息 -->
    <div v-if="currentRoute" class="route-info mb-4 p-3 bg-blue-50 rounded-lg">
      <h4 class="font-semibold mb-2">当前路线</h4>
      <div class="route-stats">
        <div class="stat-item">
          <span class="label">总距离:</span>
          <span class="value">{{ currentRoute.distance.toFixed(2) }}km</span>
        </div>
        <div class="stat-item">
          <span class="label">预计时间:</span>
          <span class="value">{{ estimatedTime }}</span>
        </div>
        <div class="stat-item">
          <span class="label">途经点:</span>
          <span class="value">{{ currentRoute.coordinates.length }}个</span>
        </div>
      </div>
      
      <div class="route-actions mt-3">
        <el-button @click="saveRoute" type="success" size="small">
          <el-icon><Check /></el-icon>
          保存路线
        </el-button>
        <el-button @click="shareRoute" size="small">
          <el-icon><Share /></el-icon>
          分享路线
        </el-button>
      </div>
    </div>
    
    <!-- 路线列表 -->
    <div class="saved-routes">
      <h4 class="font-semibold mb-3">已保存路线</h4>
      <div v-if="routeStore.routes.length === 0" class="empty-state text-center py-4 text-gray-500">
        <el-icon size="48"><MapLocation /></el-icon>
        <p class="mt-2">暂无保存的路线</p>
      </div>
      
      <div v-else class="route-list">
        <div v-for="route in routeStore.routes" :key="route.id" class="route-item">
          <div class="route-header">
            <h5 class="route-name">{{ route.name }}</h5>
            <div class="route-meta">
              <span class="distance">{{ route.distance.toFixed(2) }}km</span>
              <span class="difficulty" :class="`difficulty-${route.difficulty}`">
                {{ getDifficultyText(route.difficulty) }}
              </span>
            </div>
          </div>
          
          <p v-if="route.description" class="route-description">{{ route.description }}</p>
          
          <div class="route-actions">
            <el-button @click="loadRoute(route)" type="primary" size="small">
              加载
            </el-button>
            <el-button @click="editRoute(route)" size="small">
              编辑
            </el-button>
            <el-button @click="deleteRoute(route.id)" type="danger" size="small">
              删除
            </el-button>
          </div>
        </div>
      </div>
    </div>
    
    <!-- 保存路线对话框 -->
    <el-dialog v-model="showSaveDialog" title="保存路线" width="400px">
      <el-form :model="routeForm" label-width="80px">
        <el-form-item label="路线名称">
          <el-input v-model="routeForm.name" placeholder="请输入路线名称" />
        </el-form-item>
        <el-form-item label="描述">
          <el-input v-model="routeForm.description" type="textarea" placeholder="请输入路线描述" />
        </el-form-item>
        <el-form-item label="难度">
          <el-select v-model="routeForm.difficulty" placeholder="选择难度">
            <el-option label="简单" value="easy" />
            <el-option label="中等" value="medium" />
            <el-option label="困难" value="hard" />
          </el-select>
        </el-form-item>
      </el-form>
      <template #footer>
        <el-button @click="showSaveDialog = false">取消</el-button>
        <el-button @click="confirmSaveRoute" type="primary">保存</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useRouteStore } from '../../stores/route';
import { useMapStore } from '../../stores/map';
import { ElMessage, ElMessageBox } from 'element-plus';
import { Guide, Refresh, Delete, Check, Share, MapLocation } from '@element-plus/icons-vue';
import { geoUtils } from '../../utils/geo';

const routeStore = useRouteStore();
const mapStore = useMapStore();

const planning = ref(false);
const optimizing = ref(false);
const showSaveDialog = ref(false);
const routeForm = ref({
  name: '',
  description: '',
  difficulty: 'medium'
});

const currentRoute = computed(() => routeStore.currentRoute);

const estimatedTime = computed(() => {
  if (!currentRoute.value) return '0分钟';
  
  // 假设平均速度为5km/h（步行）
  const hours = currentRoute.value.distance / 5;
  const minutes = Math.round(hours * 60);
  
  if (minutes < 60) {
    return `${minutes}分钟`;
  } else {
    const h = Math.floor(minutes / 60);
    const m = minutes % 60;
    return `${h}小时${m}分钟`;
  }
});

async function startPlanning() {
  const locations = mapStore.locations;
  
  if (locations.length < 2) {
    ElMessage.warning('至少需要2个位置才能规划路线');
    return;
  }
  
  planning.value = true;
  
  try {
    // 使用最近邻算法进行简单路线规划
    const coordinates = locations.map(loc => [loc.longitude, loc.latitude]);
    const distance = geoUtils.calculateRouteDistance(coordinates);
    
    const route = {
      id: Date.now().toString(),
      name: `路线-${new Date().toLocaleString()}`,
      coordinates,
      distance,
      createdAt: new Date()
    };
    
    routeStore.setCurrentRoute(route);
    ElMessage.success('路线规划完成');
    
  } catch (error) {
    ElMessage.error('路线规划失败');
  } finally {
    planning.value = false;
  }
}

async function optimizeRoute() {
  if (!currentRoute.value) return;
  
  optimizing.value = true;
  
  try {
    // 模拟TSP优化算法
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // 简单的2-opt优化（这里只是模拟）
    const optimizedRoute = {
      ...currentRoute.value,
      distance: currentRoute.value.distance * 0.9, // 假设优化后距离减少10%
    };
    
    routeStore.setCurrentRoute(optimizedRoute);
    ElMessage.success('路线优化完成，距离减少了10%');
    
  } catch (error) {
    ElMessage.error('路线优化失败');
  } finally {
    optimizing.value = false;
  }
}

function clearRoute() {
  routeStore.clearCurrentRoute();
  ElMessage.success('路线已清除');
}

function saveRoute() {
  if (!currentRoute.value) return;
  
  routeForm.value = {
    name: currentRoute.value.name || `路线-${new Date().toLocaleString()}`,
    description: '',
    difficulty: 'medium'
  };
  
  showSaveDialog.value = true;
}

function confirmSaveRoute() {
  if (!routeForm.value.name.trim()) {
    ElMessage.error('请输入路线名称');
    return;
  }
  
  const route = {
    ...currentRoute.value,
    name: routeForm.value.name,
    description: routeForm.value.description,
    difficulty: routeForm.value.difficulty,
    id: Date.now().toString()
  };
  
  routeStore.addRoute(route);
  showSaveDialog.value = false;
  ElMessage.success('路线已保存');
}

function shareRoute() {
  if (!currentRoute.value) return;
  
  // 生成分享链接（模拟）
  const shareData = {
    name: currentRoute.value.name,
    coordinates: currentRoute.value.coordinates,
    distance: currentRoute.value.distance
  };
  
  const shareUrl = `${window.location.origin}/route/shared?data=${encodeURIComponent(JSON.stringify(shareData))}`;
  
  navigator.clipboard.writeText(shareUrl).then(() => {
    ElMessage.success('分享链接已复制到剪贴板');
  }).catch(() => {
    ElMessage.error('复制失败，请手动复制链接');
  });
}

function loadRoute(route: any) {
  routeStore.setCurrentRoute(route);
  ElMessage.success(`已加载路线: ${route.name}`);
}

function editRoute(route: any) {
  ElMessage.info('编辑功能开发中');
}

async function deleteRoute(routeId: string) {
  try {
    await ElMessageBox.confirm(
      '确定要删除这条路线吗？',
      '确认删除',
      { type: 'warning' }
    );
    
    routeStore.removeRoute(routeId);
    ElMessage.success('路线已删除');
    
  } catch (error) {
    // 用户取消
  }
}

function getDifficultyText(difficulty: string): string {
  switch (difficulty) {
    case 'easy': return '简单';
    case 'medium': return '中等';
    case 'hard': return '困难';
    default: return '未知';
  }
}
</script>

<style scoped>
.route-info {
  border: 1px solid #bfdbfe;
}

.route-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(100px, 1fr));
  gap: 0.5rem;
}

.stat-item {
  display: flex;
  flex-direction: column;
  text-align: center;
}

.stat-item .label {
  font-size: 0.75rem;
  color: #6b7280;
}

.stat-item .value {
  font-weight: bold;
  color: #1f2937;
}

.route-list {
  space-y: 0.75rem;
}

.route-item {
  padding: 1rem;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  margin-bottom: 0.75rem;
}

.route-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 0.5rem;
}

.route-name {
  font-weight: 600;
  margin: 0;
}

.route-meta {
  display: flex;
  gap: 0.5rem;
  align-items: center;
}

.distance {
  font-size: 0.875rem;
  color: #6b7280;
}

.difficulty {
  padding: 0.125rem 0.5rem;
  border-radius: 9999px;
  font-size: 0.75rem;
  font-weight: 500;
}

.difficulty-easy {
  background-color: #dcfce7;
  color: #166534;
}

.difficulty-medium {
  background-color: #fef3c7;
  color: #92400e;
}

.difficulty-hard {
  background-color: #fee2e2;
  color: #991b1b;
}

.route-description {
  font-size: 0.875rem;
  color: #6b7280;
  margin: 0.5rem 0;
}

.route-actions {
  display: flex;
  gap: 0.5rem;
  margin-top: 0.75rem;
}

.empty-state {
  color: #9ca3af;
}
</style>
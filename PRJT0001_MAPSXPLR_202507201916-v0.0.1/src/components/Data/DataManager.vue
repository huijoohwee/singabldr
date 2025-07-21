<template>
  <div class="data-manager">
    <!-- 数据统计 -->
    <div class="stats-grid mb-6">
      <div class="stat-card">
        <div class="stat-number">{{ dataStore.locations.length }}</div>
        <div class="stat-label">总位置数</div>
      </div>
      <div class="stat-card">
        <div class="stat-number">{{ routeStore.routes.length }}</div>
        <div class="stat-label">路线数量</div>
      </div>
      <div class="stat-card">
        <div class="stat-number">{{ totalDistance.toFixed(1) }}km</div>
        <div class="stat-label">总距离</div>
      </div>
      <div class="stat-card">
        <div class="stat-number">{{ storageUsed }}MB</div>
        <div class="stat-label">存储使用</div>
      </div>
    </div>
    
    <!-- 数据操作 -->
    <div class="data-operations">
      <el-row :gutter="12">
        <!-- 导出功能 -->
        <el-col :span="12">
          <el-card header="数据导出">
            <div class="export-options">
              <el-select v-model="exportFormat" placeholder="选择格式" class="mb-3">
                <el-option label="JSON" value="json" />
                <el-option label="GPX" value="gpx" />
                <el-option label="KML" value="kml" />
                <el-option label="CSV" value="csv" />
              </el-select>
              <el-button @click="exportData" type="primary" block>
                <el-icon><Download /></el-icon>
                导出数据
              </el-button>
            </div>
          </el-card>
        </el-col>
        
        <!-- 导入功能 -->
        <el-col :span="12">
          <el-card header="数据导入">
            <el-upload
              ref="uploadRef"
              :auto-upload="false"
              :on-change="handleFileChange"
              :show-file-list="false"
              accept=".json,.gpx,.kml,.csv"
            >
              <el-button type="primary" block>
                <el-icon><Upload /></el-icon>
                选择文件导入
              </el-button>
            </el-upload>
            <div v-if="selectedFile" class="mt-2">
              <p class="text-sm text-gray-600">已选择: {{ selectedFile.name }}</p>
              <el-button @click="importData" type="success" size="small" block>
                确认导入
              </el-button>
            </div>
          </el-card>
        </el-col>
      </el-row>
      
      <!-- 云端同步 -->
      <el-card header="云端同步" class="mt-4">
        <div class="sync-status mb-3">
          <el-tag :type="syncStatus === 'synced' ? 'success' : 'warning'">
            {{ syncStatusText }}
          </el-tag>
          <span class="ml-2 text-sm text-gray-500">
            最后同步: {{ lastSyncTime || '从未同步' }}
          </span>
        </div>
        <el-row :gutter="12">
          <el-col :span="8">
            <el-button @click="syncToCloud" :loading="syncing" type="primary" size="small" block>
              上传到云端
            </el-button>
          </el-col>
          <el-col :span="8">
            <el-button @click="syncFromCloud" :loading="syncing" size="small" block>
              从云端下载
            </el-button>
          </el-col>
          <el-col :span="8">
            <el-button @click="toggleAutoSync" size="small" block>
              {{ autoSync ? '关闭' : '开启' }}自动同步
            </el-button>
          </el-col>
        </el-row>
      </el-card>
      
      <!-- 数据备份 -->
      <el-card header="数据备份" class="mt-4">
        <el-row :gutter="12">
          <el-col :span="12">
            <el-button @click="createBackup" type="warning" block>
              <el-icon><FolderAdd /></el-icon>
              创建备份
            </el-button>
          </el-col>
          <el-col :span="12">
            <el-button @click="showBackupList" block>
              <el-icon><Folder /></el-icon>
              管理备份
            </el-button>
          </el-col>
        </el-row>
      </el-card>
    </div>
    
    <!-- 备份列表对话框 -->
    <el-dialog v-model="showBackups" title="备份管理" width="500px">
      <div class="backup-list">
        <div v-for="backup in backups" :key="backup.id" class="backup-item">
          <div class="backup-info">
            <h4>{{ backup.name }}</h4>
            <p class="text-sm text-gray-500">{{ formatDate(backup.createdAt) }}</p>
            <p class="text-xs text-gray-400">{{ backup.size }}</p>
          </div>
          <div class="backup-actions">
            <el-button @click="restoreBackup(backup)" type="primary" size="small">
              恢复
            </el-button>
            <el-button @click="deleteBackup(backup.id)" type="danger" size="small">
              删除
            </el-button>
          </div>
        </div>
      </div>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { useDataStore } from '../../stores/data';
import { useMapStore } from '../../stores/map';
import { useRouteStore } from '../../stores/route';
import { ElMessage, ElMessageBox } from 'element-plus';
import { Download, Upload, FolderAdd, Folder } from '@element-plus/icons-vue';
import { geoUtils } from '../../utils/geo';

const dataStore = useDataStore();
const mapStore = useMapStore();
const routeStore = useRouteStore();

const exportFormat = ref('json');
const selectedFile = ref(null);
const uploadRef = ref();
const syncing = ref(false);
const syncStatus = ref('pending');
const autoSync = ref(false);
const showBackups = ref(false);
const backups = ref([]);

const totalDistance = computed(() => {
  return routeStore.routes.reduce((total, route) => total + route.distance, 0);
});

const storageUsed = computed(() => {
  const data = JSON.stringify({
    locations: mapStore.locations,
    routes: routeStore.routes
  });
  return (new Blob([data]).size / 1024 / 1024).toFixed(2);
});

const syncStatusText = computed(() => {
  switch (syncStatus.value) {
    case 'synced': return '已同步';
    case 'pending': return '待同步';
    case 'error': return '同步失败';
    default: return '未知状态';
  }
});

const lastSyncTime = computed(() => {
  return dataStore.lastSyncTime ? 
    new Date(dataStore.lastSyncTime).toLocaleString() : null;
});

onMounted(() => {
  loadBackups();
});

function exportData() {
  const data = {
    locations: mapStore.locations,
    routes: routeStore.routes,
    exportTime: new Date().toISOString(),
    version: '1.0.0'
  };
  
  let content: string;
  let filename: string;
  let mimeType: string;
  
  switch (exportFormat.value) {
    case 'json':
      content = JSON.stringify(data, null, 2);
      filename = `mapsxplr-data-${Date.now()}.json`;
      mimeType = 'application/json';
      break;
      
    case 'gpx':
      content = dataStore.exportToGPX(data.locations);
      filename = `mapsxplr-locations-${Date.now()}.gpx`;
      mimeType = 'application/gpx+xml';
      break;
      
    case 'kml':
      content = dataStore.exportToKML(data.locations);
      filename = `mapsxplr-locations-${Date.now()}.kml`;
      mimeType = 'application/vnd.google-earth.kml+xml';
      break;
      
    case 'csv':
      content = exportToCSV(data.locations);
      filename = `mapsxplr-locations-${Date.now()}.csv`;
      mimeType = 'text/csv';
      break;
      
    default:
      ElMessage.error('不支持的导出格式');
      return;
  }
  
  downloadFile(content, filename, mimeType);
  ElMessage.success('数据导出成功');
}

function exportToCSV(locations: any[]): string {
  const headers = ['名称', '描述', '纬度', '经度', '分类', '标签', '创建时间'];
  const rows = locations.map(loc => [
    loc.name,
    loc.description || '',
    loc.latitude,
    loc.longitude,
    loc.category || '',
    (loc.tags || []).join(';'),
    new Date(loc.createdAt).toLocaleString()
  ]);
  
  return [headers, ...rows]
    .map(row => row.map(cell => `"${cell}"`).join(','))
    .join('\n');
}

function downloadFile(content: string, filename: string, mimeType: string) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

function handleFileChange(file: any) {
  selectedFile.value = file;
}

async function importData() {
  if (!selectedFile.value) {
    ElMessage.error('请先选择文件');
    return;
  }
  
  try {
    const content = await readFileContent(selectedFile.value.raw);
    const extension = selectedFile.value.name.split('.').pop()?.toLowerCase();
    
    let importedData;
    
    switch (extension) {
      case 'json':
        importedData = JSON.parse(content);
        break;
        
      case 'gpx':
        importedData = await dataStore.parseGPX(content);
        break;
        
      case 'kml':
        importedData = await dataStore.parseKML(content);
        break;
        
      case 'csv':
        importedData = parseCSV(content);
        break;
        
      default:
        throw new Error('不支持的文件格式');
    }
    
    // 确认导入
    await ElMessageBox.confirm(
      `确定要导入 ${importedData.locations?.length || 0} 个位置吗？`,
      '确认导入',
      { type: 'warning' }
    );
    
    // 执行导入
    if (importedData.locations) {
      importedData.locations.forEach((location: any) => {
        mapStore.addLocation({
          ...location,
          id: Date.now().toString() + Math.random().toString(36).substr(2, 9)
        });
      });
    }
    
    if (importedData.routes) {
      importedData.routes.forEach((route: any) => {
        routeStore.addRoute({
          ...route,
          id: Date.now().toString() + Math.random().toString(36).substr(2, 9)
        });
      });
    }
    
    selectedFile.value = null;
    ElMessage.success('数据导入成功');
    
  } catch (error) {
    console.error('导入失败:', error);
    ElMessage.error('导入失败: ' + error.message);
  }
}

function readFileContent(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = (e) => resolve(e.target?.result as string);
    reader.onerror = reject;
    reader.readAsText(file);
  });
}

function parseCSV(content: string): any {
  const lines = content.split('\n');
  const headers = lines[0].split(',').map(h => h.replace(/"/g, ''));
  
  const locations = lines.slice(1)
    .filter(line => line.trim())
    .map(line => {
      const values = line.split(',').map(v => v.replace(/"/g, ''));
      return {
        name: values[0],
        description: values[1],
        latitude: parseFloat(values[2]),
        longitude: parseFloat(values[3]),
        category: values[4],
        tags: values[5] ? values[5].split(';') : [],
        createdAt: new Date(values[6] || Date.now()),
        updatedAt: new Date()
      };
    });
    
  return { locations };
}

async function syncToCloud() {
  syncing.value = true;
  try {
    // 模拟云端同步
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    dataStore.updateSyncTime();
    syncStatus.value = 'synced';
    ElMessage.success('数据已同步到云端');
  } catch (error) {
    syncStatus.value = 'error';
    ElMessage.error('同步失败');
  } finally {
    syncing.value = false;
  }
}

async function syncFromCloud() {
  syncing.value = true;
  try {
    // 模拟从云端下载
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    ElMessage.success('数据已从云端同步');
  } catch (error) {
    ElMessage.error('同步失败');
  } finally {
    syncing.value = false;
  }
}

function toggleAutoSync() {
  autoSync.value = !autoSync.value;
  ElMessage.success(`自动同步已${autoSync.value ? '开启' : '关闭'}`);
}

function createBackup() {
  const backup = {
    id: Date.now().toString(),
    name: `备份-${new Date().toLocaleString()}`,
    data: {
      locations: mapStore.locations,
      routes: routeStore.routes
    },
    createdAt: new Date(),
    size: storageUsed.value + 'MB'
  };
  
  backups.value.unshift(backup);
  localStorage.setItem('mapsxplr-backups', JSON.stringify(backups.value));
  ElMessage.success('备份创建成功');
}

function showBackupList() {
  showBackups.value = true;
}

function loadBackups() {
  const saved = localStorage.getItem('mapsxplr-backups');
  if (saved) {
    backups.value = JSON.parse(saved);
  }
}

async function restoreBackup(backup: any) {
  try {
    await ElMessageBox.confirm(
      '恢复备份将覆盖当前所有数据，确定继续吗？',
      '确认恢复',
      { type: 'warning' }
    );
    
    // 清除当前数据
    mapStore.clearAllLocations();
    routeStore.clearAllRoutes();
    
    // 恢复备份数据
    backup.data.locations.forEach((location: any) => {
      mapStore.addLocation(location);
    });
    
    backup.data.routes.forEach((route: any) => {
      routeStore.addRoute(route);
    });
    
    showBackups.value = false;
    ElMessage.success('备份恢复成功');
    
  } catch (error) {
    // 用户取消
  }
}

function deleteBackup(backupId: string) {
  backups.value = backups.value.filter(b => b.id !== backupId);
  localStorage.setItem('mapsxplr-backups', JSON.stringify(backups.value));
  ElMessage.success('备份已删除');
}

function formatDate(date: Date): string {
  return new Date(date).toLocaleString();
}
</script>

<style scoped>
.stats-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 1rem;
}

.stat-card {
  background: white;
  padding: 1rem;
  border-radius: 8px;
  border: 1px solid #e5e7eb;
  text-align: center;
}

.stat-number {
  font-size: 1.5rem;
  font-weight: bold;
  color: #1f2937;
}

.stat-label {
  font-size: 0.875rem;
  color: #6b7280;
  margin-top: 0.25rem;
}

.backup-item {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 1rem;
  border: 1px solid #e5e7eb;
  border-radius: 8px;
  margin-bottom: 0.5rem;
}

.backup-info h4 {
  margin: 0 0 0.25rem 0;
  font-size: 1rem;
}

.backup-actions {
  display: flex;
  gap: 0.5rem;
}
</style>
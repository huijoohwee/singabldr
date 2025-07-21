<template>
  <div class="location-list">
    <!-- 列表头部 -->
    <div class="flex justify-between items-center mb-4">
      <h3 class="text-xl font-semibold text-gray-800">
        📋 位置列表 ({{ totalLocations }})
      </h3>
      <el-button 
        @click="showAddDialog = true"
        type="primary"
        icon="Plus"
        size="small"
      >
        添加位置
      </el-button>
    </div>
    
    <!-- 搜索和筛选 -->
    <div class="mb-4 space-y-2">
      <el-input
        v-model="searchQuery"
        placeholder="搜索位置..."
        prefix-icon="Search"
        size="small"
        clearable
      />
      
      <el-select
        v-model="selectedCategory"
        placeholder="选择分类"
        size="small"
        clearable
        style="width: 100%"
      >
        <el-option label="全部" value="" />
        <el-option label="餐厅" value="餐厅" />
        <el-option label="景点" value="景点" />
        <el-option label="酒店" value="酒店" />
        <el-option label="购物" value="购物" />
        <el-option label="交通" value="交通" />
      </el-select>
    </div>
    
    <!-- 使用加载状态组件包装位置列表 -->
    <LoadingStates
      :loading="loading"
      :error="error"
      :empty="!loading && !error && filteredLocations.length === 0"
      type="skeleton"
      :lines="6"
      error-title="加载位置失败"
      error-message="无法获取位置列表，请检查网络连接"
      empty-title="暂无位置"
      empty-message="您还没有添加任何位置标记"
      :retryable="true"
      @retry="loadLocations"
    >
      <!-- 空状态自定义操作 -->
      <template #empty-action>
        <el-button 
          @click="showAddDialog = true"
          type="primary"
          size="small"
          class="mt-2"
        >
          添加第一个位置
        </el-button>
      </template>
      
      <!-- 位置卡片列表 -->
      <div class="space-y-3 max-h-96 overflow-y-auto">
        <LocationCard
          v-for="location in filteredLocations"
          :key="location.id"
          :location="location"
          @locate="handleLocate"
          @edit="handleEdit"
          @delete="handleDelete"
          @rate="handleRate"
        />
      </div>
    </LoadingStates>
    
    <!-- 添加位置对话框 -->
    <el-dialog
      v-model="showAddDialog"
      title="添加新位置"
      width="400px"
    >
      <el-form :model="newLocation" label-width="80px">
        <el-form-item label="名称">
          <el-input v-model="newLocation.name" placeholder="输入位置名称" />
        </el-form-item>
        <el-form-item label="纬度">
          <el-input-number v-model="newLocation.lat" :precision="6" style="width: 100%" />
        </el-form-item>
        <el-form-item label="经度">
          <el-input-number v-model="newLocation.lng" :precision="6" style="width: 100%" />
        </el-form-item>
        <el-form-item label="描述">
          <el-input v-model="newLocation.description" type="textarea" rows="2" />
        </el-form-item>
        <el-form-item label="分类">
          <el-select v-model="newLocation.category" style="width: 100%">
            <el-option label="餐厅" value="餐厅" />
            <el-option label="景点" value="景点" />
            <el-option label="酒店" value="酒店" />
            <el-option label="购物" value="购物" />
            <el-option label="交通" value="交通" />
          </el-select>
        </el-form-item>
      </el-form>
      
      <template #footer>
        <el-button @click="showAddDialog = false">取消</el-button>
        <el-button type="primary" @click="handleAddLocation">添加</el-button>
      </template>
    </el-dialog>
  </div>
</template>

<script setup lang="ts">
import { ref, computed, onMounted } from 'vue';
import { ElButton, ElInput, ElSelect, ElOption, ElDialog, ElForm, ElFormItem, ElInputNumber, ElMessage } from 'element-plus';
import { Search, LocationInformation } from '@element-plus/icons-vue';
import LocationCard from './LocationCard.vue';
import { useMapStore } from '../stores/map';
import LoadingStates from './UI/LoadingStates.vue';

const mapStore = useMapStore();
const loading = ref(true);
const error = ref<string | null>(null);

// 加载位置数据
const loadLocations = async () => {
  loading.value = true;
  error.value = null;
  
  try {
    // 这里可以是实际的API调用
    await mapStore.fetchLocations();
    loading.value = false;
  } catch (err) {
    loading.value = false;
    error.value = err instanceof Error ? err.message : '加载位置失败';
    ElMessage.error('无法加载位置数据');
  }
};

onMounted(() => {
  loadLocations();
});

// ... 现有代码 ...
</script>

<style scoped>
.location-list {
  @apply h-full;
}
</style>
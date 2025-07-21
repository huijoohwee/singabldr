<template>
  <el-dialog
    v-model="visible"
    :title="location?.name || '地点详情'"
    width="600px"
    :before-close="handleClose"
    class="location-detail-modal"
  >
    <LocationDetailCard
      v-if="location"
      :location="location"
      :editable="editable"
      @locate="handleLocate"
      @navigate="handleNavigate"
      @share="handleShare"
      @edit="handleEdit"
      @favorite="handleFavorite"
      @rate="handleRate"
    />
    
    <template #footer>
      <div class="flex justify-between">
        <div>
          <el-button @click="handleAddToRoute" type="primary" plain>
            <el-icon><Plus /></el-icon>
            添加到路线
          </el-button>
        </div>
        <div>
          <el-button @click="handleClose">关闭</el-button>
          <el-button @click="handleEdit" type="primary">编辑</el-button>
        </div>
      </div>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import { ElDialog, ElButton, ElIcon } from 'element-plus';
import { Plus } from '@element-plus/icons-vue';
import LocationDetailCard from './LocationDetailCard.vue';
import type { Location } from '../types';

interface Props {
  modelValue: boolean;
  location: Location | null;
  editable?: boolean;
}

interface Emits {
  'update:modelValue': [value: boolean];
  locate: [location: Location];
  navigate: [location: Location];
  share: [location: Location];
  edit: [location: Location];
  favorite: [location: Location, isFavorite: boolean];
  rate: [location: Location, rating: number];
  addToRoute: [location: Location];
}

const props = withDefaults(defineProps<Props>(), {
  editable: true
});

const emit = defineEmits<Emits>();

const visible = ref(props.modelValue);

watch(() => props.modelValue, (newValue) => {
  visible.value = newValue;
});

watch(visible, (newValue) => {
  emit('update:modelValue', newValue);
});

const handleClose = () => {
  visible.value = false;
};

const handleLocate = (location: Location) => {
  emit('locate', location);
  handleClose();
};

const handleNavigate = (location: Location) => {
  emit('navigate', location);
};

const handleShare = (location: Location) => {
  emit('share', location);
};

const handleEdit = (location: Location) => {
  emit('edit', location);
  handleClose();
};

const handleFavorite = (location: Location, isFavorite: boolean) => {
  emit('favorite', location, isFavorite);
};

const handleRate = (location: Location, rating: number) => {
  emit('rate', location, rating);
};

const handleAddToRoute = () => {
  if (props.location) {
    emit('addToRoute', props.location);
  }
};
</script>

<style>
.location-detail-modal .el-dialog__body {
  padding: 0;
}
</style>
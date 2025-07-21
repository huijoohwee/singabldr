<template>
  <button 
    :class="buttonClasses"
    :disabled="disabled || loading"
    :type="htmlType"
    @click="$emit('click', $event)"
  >
    <span v-if="loading" class="loading-spinner mr-2"></span>
    <el-icon v-else-if="icon" class="mr-2">
      <component :is="icon" />
    </el-icon>
    <slot />
  </button>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import { ElIcon } from 'element-plus';

interface Props {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger' | 'success';
  size?: 'xs' | 'sm' | 'md' | 'lg';
  icon?: any;
  loading?: boolean;
  disabled?: boolean;
  htmlType?: 'button' | 'submit' | 'reset';
  block?: boolean;
  rounded?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  loading: false,
  disabled: false,
  htmlType: 'button',
  block: false,
  rounded: false
});

defineEmits(['click']);

const buttonClasses = computed(() => {
  const base = 'inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2';
  
  const variants = {
    primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500 border border-blue-600',
    secondary: 'bg-gray-600 text-white hover:bg-gray-700 focus:ring-gray-500 border border-gray-600',
    outline: 'bg-transparent text-blue-600 hover:bg-blue-50 focus:ring-blue-500 border border-blue-600',
    ghost: 'bg-transparent text-blue-600 hover:bg-blue-50 focus:ring-blue-500 border-none',
    danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500 border border-red-600',
    success: 'bg-green-600 text-white hover:bg-green-700 focus:ring-green-500 border border-green-600'
  };
  
  const sizes = {
    xs: 'px-2 py-1 text-xs',
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2 text-base',
    lg: 'px-6 py-3 text-lg'
  };
  
  const blockClass = props.block ? 'w-full' : '';
  const roundedClass = props.rounded ? 'rounded-full' : 'rounded-md';
  const disabledClass = (props.disabled || props.loading) ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer';
  
  return `${base} ${variants[props.variant]} ${sizes[props.size]} ${blockClass} ${roundedClass} ${disabledClass}`;
});
</script>

<style scoped>
.loading-spinner {
  @apply inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin;
}

/* 当按钮是危险或成功变体时，调整加载动画的颜色 */
button.bg-red-600 .loading-spinner,
button.bg-green-600 .loading-spinner {
  @apply border-white border-t-transparent;
}

/* 当按钮是轮廓或幽灵变体时，调整加载动画的颜色 */
button.bg-transparent .loading-spinner {
  @apply border-blue-600 border-t-transparent;
}
</style>
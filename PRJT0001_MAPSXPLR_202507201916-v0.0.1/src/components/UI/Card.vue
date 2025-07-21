<template>
  <div 
    :class="cardClasses"
    :style="cardStyle"
  >
    <!-- 卡片头部 -->
    <div 
      v-if="$slots.header || title" 
      :class="['card-header', headerClass]"
    >
      <slot name="header">
        <h3 :class="titleClass">{{ title }}</h3>
        <p v-if="subtitle" :class="subtitleClass">{{ subtitle }}</p>
      </slot>
    </div>
    
    <!-- 卡片内容 -->
    <div :class="['card-body', bodyClass]">
      <slot></slot>
    </div>
    
    <!-- 卡片底部 -->
    <div 
      v-if="$slots.footer" 
      :class="['card-footer', footerClass]"
    >
      <slot name="footer"></slot>
    </div>
  </div>
</template>

<script setup lang="ts">
import { computed } from 'vue';

interface Props {
  variant?: 'default' | 'outline' | 'filled' | 'elevated';
  padding?: 'none' | 'sm' | 'md' | 'lg';
  title?: string;
  subtitle?: string;
  titleClass?: string;
  subtitleClass?: string;
  headerClass?: string;
  bodyClass?: string;
  footerClass?: string;
  hoverable?: boolean;
  bordered?: boolean;
  rounded?: 'none' | 'sm' | 'md' | 'lg' | 'xl';
  width?: string;
  maxWidth?: string;
  minHeight?: string;
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'default',
  padding: 'md',
  titleClass: 'text-lg font-semibold text-gray-900',
  subtitleClass: 'text-sm text-gray-500 mt-1',
  headerClass: '',
  bodyClass: '',
  footerClass: '',
  hoverable: false,
  bordered: true,
  rounded: 'md'
});

const paddingMap = {
  none: 'p-0',
  sm: 'p-3',
  md: 'p-4',
  lg: 'p-6'
};

const roundedMap = {
  none: 'rounded-none',
  sm: 'rounded-sm',
  md: 'rounded-md',
  lg: 'rounded-lg',
  xl: 'rounded-xl'
};

const variantClasses = {
  default: 'bg-white',
  outline: 'bg-white',
  filled: 'bg-gray-50',
  elevated: 'bg-white shadow-md'
};

const cardClasses = computed(() => {
  const base = variantClasses[props.variant];
  const rounded = roundedMap[props.rounded];
  const border = props.bordered && props.variant !== 'elevated' ? 'border border-gray-200' : '';
  const hover = props.hoverable ? 'hover:shadow-lg transition-shadow duration-200' : '';
  
  return `card ${base} ${rounded} ${border} ${hover} overflow-hidden`;
});

const cardStyle = computed(() => {
  const styles: Record<string, string> = {};
  
  if (props.width) styles.width = props.width;
  if (props.maxWidth) styles.maxWidth = props.maxWidth;
  if (props.minHeight) styles.minHeight = props.minHeight;
  
  return styles;
});
</script>

<style scoped>
.card-header {
  @apply border-b border-gray-200;
}

.card-header,
.card-body,
.card-footer {
  @apply v-bind('paddingMap[props.padding]');
}

.card-footer {
  @apply border-t border-gray-200;
}
</style>
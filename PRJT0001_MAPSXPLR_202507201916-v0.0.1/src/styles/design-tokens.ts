// 设计令牌系统
export const designTokens = {
  colors: {
    // 主色调
    primary: {
      50: '#eff6ff',
      100: '#dbeafe',
      200: '#bfdbfe',
      300: '#93c5fd',
      400: '#60a5fa',
      500: '#3b82f6',
      600: '#2563eb',
      700: '#1d4ed8',
      800: '#1e40af',
      900: '#1e3a8a',
      950: '#172554'
    },
    // 中性色
    gray: {
      50: '#f9fafb',
      100: '#f3f4f6',
      200: '#e5e7eb',
      300: '#d1d5db',
      400: '#9ca3af',
      500: '#6b7280',
      600: '#4b5563',
      700: '#374151',
      800: '#1f2937',
      900: '#111827',
      950: '#030712'
    },
    // 语义色
    semantic: {
      success: '#10b981', // 绿色
      warning: '#f59e0b', // 黄色
      error: '#ef4444',   // 红色
      info: '#06b6d4'     // 青色
    }
  },
  // 间距系统
  spacing: {
    '0': '0',
    'px': '1px',
    '0.5': '0.125rem',
    '1': '0.25rem',
    '1.5': '0.375rem',
    '2': '0.5rem',
    '2.5': '0.625rem',
    '3': '0.75rem',
    '3.5': '0.875rem',
    '4': '1rem',
    '5': '1.25rem',
    '6': '1.5rem',
    '8': '2rem',
    '10': '2.5rem',
    '12': '3rem',
    '16': '4rem',
    '20': '5rem',
    '24': '6rem',
    '32': '8rem',
    '40': '10rem',
    '48': '12rem',
    '56': '14rem',
    '64': '16rem'
  },
  // 字体系统
  typography: {
    fontFamily: {
      sans: ['Inter', 'system-ui', 'sans-serif'],
      serif: ['Georgia', 'Cambria', 'serif'],
      mono: ['JetBrains Mono', 'monospace']
    },
    fontSize: {
      'xs': '0.75rem',    // 12px
      'sm': '0.875rem',   // 14px
      'base': '1rem',     // 16px
      'lg': '1.125rem',   // 18px
      'xl': '1.25rem',    // 20px
      '2xl': '1.5rem',    // 24px
      '3xl': '1.875rem',  // 30px
      '4xl': '2.25rem',   // 36px
      '5xl': '3rem',      // 48px
      '6xl': '3.75rem',   // 60px
    },
    fontWeight: {
      thin: '100',
      extralight: '200',
      light: '300',
      normal: '400',
      medium: '500',
      semibold: '600',
      bold: '700',
      extrabold: '800',
      black: '900',
    },
    lineHeight: {
      none: '1',
      tight: '1.25',
      snug: '1.375',
      normal: '1.5',
      relaxed: '1.625',
      loose: '2',
    }
  },
  // 圆角系统
  borderRadius: {
    'none': '0',
    'sm': '0.125rem',   // 2px
    'DEFAULT': '0.25rem', // 4px
    'md': '0.375rem',   // 6px
    'lg': '0.5rem',     // 8px
    'xl': '0.75rem',    // 12px
    '2xl': '1rem',      // 16px
    '3xl': '1.5rem',    // 24px
    'full': '9999px',
  },
  // 阴影系统
  boxShadow: {
    'sm': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
    'DEFAULT': '0 1px 3px 0 rgba(0, 0, 0, 0.1), 0 1px 2px 0 rgba(0, 0, 0, 0.06)',
    'md': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
    'lg': '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)',
    'xl': '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
    '2xl': '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    'inner': 'inset 0 2px 4px 0 rgba(0, 0, 0, 0.06)',
    'none': 'none',
  },
  // 过渡系统
  transition: {
    property: {
      'none': 'none',
      'all': 'all',
      'DEFAULT': 'background-color, border-color, color, fill, stroke, opacity, box-shadow, transform',
      'colors': 'background-color, border-color, color, fill, stroke',
      'opacity': 'opacity',
      'shadow': 'box-shadow',
      'transform': 'transform',
    },
    timingFunction: {
      'DEFAULT': 'cubic-bezier(0.4, 0, 0.2, 1)',
      'linear': 'linear',
      'in': 'cubic-bezier(0.4, 0, 1, 1)',
      'out': 'cubic-bezier(0, 0, 0.2, 1)',
      'in-out': 'cubic-bezier(0.4, 0, 0.2, 1)',
    },
    duration: {
      '75': '75ms',
      '100': '100ms',
      '150': '150ms',
      '200': '200ms',
      '300': '300ms',
      '500': '500ms',
      '700': '700ms',
      '1000': '1000ms',
    }
  }
};

// 导出设计令牌的CSS变量版本，用于全局样式
export const generateCSSVariables = () => {
  let cssVars = ':root {\n';
  
  // 颜色变量
  Object.entries(designTokens.colors.primary).forEach(([key, value]) => {
    cssVars += `  --color-primary-${key}: ${value};\n`;
  });
  
  Object.entries(designTokens.colors.gray).forEach(([key, value]) => {
    cssVars += `  --color-gray-${key}: ${value};\n`;
  });
  
  Object.entries(designTokens.colors.semantic).forEach(([key, value]) => {
    cssVars += `  --color-${key}: ${value};\n`;
  });
  
  // 间距变量
  Object.entries(designTokens.spacing).forEach(([key, value]) => {
    cssVars += `  --spacing-${key}: ${value};\n`;
  });
  
  // 字体变量
  Object.entries(designTokens.typography.fontSize).forEach(([key, value]) => {
    cssVars += `  --font-size-${key}: ${value};\n`;
  });
  
  // 圆角变量
  Object.entries(designTokens.borderRadius).forEach(([key, value]) => {
    const varKey = key === 'DEFAULT' ? 'default' : key;
    cssVars += `  --radius-${varKey}: ${value};\n`;
  });
  
  cssVars += '}';
  return cssVars;
};
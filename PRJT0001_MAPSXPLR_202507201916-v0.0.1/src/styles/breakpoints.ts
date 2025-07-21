// 响应式断点系统
export const breakpoints = {
  sm: '640px',   // 小屏手机
  md: '768px',   // 大屏手机/小屏平板
  lg: '1024px',  // 平板/小屏桌面
  xl: '1280px',  // 桌面
  '2xl': '1536px' // 大屏桌面
}

// 媒体查询助手
export const media = {
  sm: `@media (min-width: ${breakpoints.sm})`,
  md: `@media (min-width: ${breakpoints.md})`,
  lg: `@media (min-width: ${breakpoints.lg})`,
  xl: `@media (min-width: ${breakpoints.xl})`,
  '2xl': `@media (min-width: ${breakpoints['2xl']})`,
  // 移动优先的反向查询
  maxSm: `@media (max-width: ${breakpoints.sm})`,
  maxMd: `@media (max-width: ${breakpoints.md})`,
  maxLg: `@media (max-width: ${breakpoints.lg})`,
  // 方向查询
  portrait: `@media (orientation: portrait)`,
  landscape: `@media (orientation: landscape)`
}
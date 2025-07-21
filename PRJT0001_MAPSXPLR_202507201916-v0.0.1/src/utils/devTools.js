// 开发环境UI调试工具
export class UIDebugger {
  constructor() {
    this.isDebugMode = import.meta.env.DEV;
    this.init();
  }

  init() {
    if (!this.isDebugMode) return;
    
    // 添加调试面板
    this.createDebugPanel();
    
    // 添加快捷键
    this.addKeyboardShortcuts();
    
    // 添加网格系统
    this.addGridOverlay();
  }

  createDebugPanel() {
    const panel = document.createElement('div');
    panel.id = 'ui-debug-panel';
    panel.innerHTML = `
      <div class="debug-panel">
        <h3>🎨 UI 调试工具</h3>
        <button onclick="window.uiDebugger.toggleGrid()">切换网格</button>
        <button onclick="window.uiDebugger.highlightComponents()">高亮组件</button>
        <button onclick="window.uiDebugger.measureSpacing()">测量间距</button>
        <button onclick="window.uiDebugger.colorPicker()">颜色选择器</button>
        <button onclick="window.uiDebugger.responsiveTest()">响应式测试</button>
      </div>
    `;
    
    // 样式
    const style = document.createElement('style');
    style.textContent = `
      .debug-panel {
        position: fixed;
        top: 20px;
        right: 20px;
        background: rgba(0, 0, 0, 0.9);
        color: white;
        padding: 15px;
        border-radius: 8px;
        z-index: 9999;
        font-size: 12px;
        backdrop-filter: blur(10px);
      }
      .debug-panel button {
        display: block;
        width: 100%;
        margin: 5px 0;
        padding: 8px;
        background: #3b82f6;
        color: white;
        border: none;
        border-radius: 4px;
        cursor: pointer;
      }
      .debug-panel button:hover {
        background: #2563eb;
      }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(panel);
    
    // 全局访问
    window.uiDebugger = this;
  }

  addKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
      if (e.ctrlKey || e.metaKey) {
        switch(e.key) {
          case 'g':
            e.preventDefault();
            this.toggleGrid();
            break;
          case 'h':
            e.preventDefault();
            this.highlightComponents();
            break;
          case 'm':
            e.preventDefault();
            this.measureSpacing();
            break;
        }
      }
    });
  }

  toggleGrid() {
    const existing = document.getElementById('debug-grid');
    if (existing) {
      existing.remove();
      return;
    }

    const grid = document.createElement('div');
    grid.id = 'debug-grid';
    grid.style.cssText = `
      position: fixed;
      top: 0;
      left: 0;
      width: 100vw;
      height: 100vh;
      pointer-events: none;
      z-index: 9998;
      background-image: 
        linear-gradient(rgba(255, 0, 0, 0.1) 1px, transparent 1px),
        linear-gradient(90deg, rgba(255, 0, 0, 0.1) 1px, transparent 1px);
      background-size: 20px 20px;
    `;
    document.body.appendChild(grid);
  }

  highlightComponents() {
    const components = document.querySelectorAll('[id*="container"], [class*="component"], .timeline-item, .location-card');
    components.forEach((el, index) => {
      el.style.outline = `2px solid hsl(${index * 60}, 70%, 50%)`;
      el.style.outlineOffset = '2px';
      
      setTimeout(() => {
        el.style.outline = '';
        el.style.outlineOffset = '';
      }, 3000);
    });
  }

  measureSpacing() {
    let isActive = false;
    
    const measureTool = (e) => {
      if (!isActive) return;
      
      const rect = e.target.getBoundingClientRect();
      const tooltip = document.createElement('div');
      tooltip.className = 'measure-tooltip';
      tooltip.innerHTML = `
        <div>宽度: ${rect.width.toFixed(1)}px</div>
        <div>高度: ${rect.height.toFixed(1)}px</div>
        <div>位置: (${rect.left.toFixed(1)}, ${rect.top.toFixed(1)})</div>
      `;
      
      tooltip.style.cssText = `
        position: fixed;
        left: ${e.clientX + 10}px;
        top: ${e.clientY + 10}px;
        background: rgba(0, 0, 0, 0.9);
        color: white;
        padding: 8px;
        border-radius: 4px;
        font-size: 11px;
        z-index: 10000;
        pointer-events: none;
      `;
      
      document.body.appendChild(tooltip);
      
      setTimeout(() => tooltip.remove(), 2000);
    };
    
    if (!isActive) {
      isActive = true;
      document.addEventListener('mouseover', measureTool);
      
      setTimeout(() => {
        isActive = false;
        document.removeEventListener('mouseover', measureTool);
      }, 10000);
    }
  }

  colorPicker() {
    const picker = document.createElement('input');
    picker.type = 'color';
    picker.style.cssText = `
      position: fixed;
      top: 100px;
      right: 20px;
      z-index: 10000;
    `;
    
    picker.addEventListener('change', (e) => {
      console.log('选中颜色:', e.target.value);
      // 可以应用到选中的元素
    });
    
    document.body.appendChild(picker);
    picker.click();
    
    setTimeout(() => picker.remove(), 5000);
  }

  responsiveTest() {
    const sizes = [
      { name: 'iPhone 12', width: 390, height: 844 },
      { name: 'iPad', width: 768, height: 1024 },
      { name: 'MacBook Pro 13"', width: 1280, height: 800 },
      { name: 'MacBook Pro 16"', width: 1728, height: 1117 },
      { name: 'Desktop', width: 1920, height: 1080 }
    ];
    
    const testPanel = document.createElement('div');
    testPanel.innerHTML = `
      <div class="responsive-test-panel">
        <h4>📱 响应式测试</h4>
        ${sizes.map(size => `
          <button onclick="window.resizeTo(${size.width}, ${size.height})">
            ${size.name} (${size.width}×${size.height})
          </button>
        `).join('')}
        <button onclick="this.parentElement.parentElement.remove()">关闭</button>
      </div>
    `;
    
    testPanel.style.cssText = `
      position: fixed;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      background: rgba(0, 0, 0, 0.95);
      color: white;
      padding: 20px;
      border-radius: 12px;
      z-index: 10001;
    `;
    
    document.body.appendChild(testPanel);
  }
}

// 自动初始化
if (import.meta.env.DEV) {
  new UIDebugger();
}
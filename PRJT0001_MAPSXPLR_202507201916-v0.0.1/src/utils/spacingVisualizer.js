export class SpacingVisualizer {
  constructor() {
    this.isActive = false;
    this.overlays = [];
  }

  toggle() {
    if (this.isActive) {
      this.hide();
    } else {
      this.show();
    }
  }

  show() {
    this.isActive = true;
    this.createOverlays();
  }

  hide() {
    this.isActive = false;
    this.overlays.forEach(overlay => overlay.remove());
    this.overlays = [];
  }

  createOverlays() {
    const elements = document.querySelectorAll('*');
    
    elements.forEach(el => {
      const computed = getComputedStyle(el);
      const rect = el.getBoundingClientRect();
      
      // 跳过太小的元素
      if (rect.width < 10 || rect.height < 10) return;
      
      const padding = {
        top: parseInt(computed.paddingTop),
        right: parseInt(computed.paddingRight),
        bottom: parseInt(computed.paddingBottom),
        left: parseInt(computed.paddingLeft)
      };
      
      const margin = {
        top: parseInt(computed.marginTop),
        right: parseInt(computed.marginRight),
        bottom: parseInt(computed.marginBottom),
        left: parseInt(computed.marginLeft)
      };
      
      // 创建padding覆盖层
      if (padding.top || padding.right || padding.bottom || padding.left) {
        this.createPaddingOverlay(rect, padding);
      }
      
      // 创建margin覆盖层
      if (margin.top || margin.right || margin.bottom || margin.left) {
        this.createMarginOverlay(rect, margin);
      }
    });
  }

  createPaddingOverlay(rect, padding) {
    const overlay = document.createElement('div');
    overlay.className = 'spacing-overlay padding-overlay';
    overlay.style.cssText = `
      position: fixed;
      pointer-events: none;
      z-index: 9997;
      background: rgba(0, 255, 0, 0.2);
      border: 1px solid rgba(0, 255, 0, 0.5);
      left: ${rect.left + window.scrollX}px;
      top: ${rect.top + window.scrollY}px;
      width: ${rect.width}px;
      height: ${rect.height}px;
    `;
    
    // 添加标签
    const label = document.createElement('div');
    label.textContent = `P: ${padding.top}/${padding.right}/${padding.bottom}/${padding.left}`;
    label.style.cssText = `
      position: absolute;
      top: -20px;
      left: 0;
      background: rgba(0, 255, 0, 0.8);
      color: white;
      padding: 2px 6px;
      font-size: 10px;
      border-radius: 3px;
    `;
    
    overlay.appendChild(label);
    document.body.appendChild(overlay);
    this.overlays.push(overlay);
  }

  createMarginOverlay(rect, margin) {
    const overlay = document.createElement('div');
    overlay.className = 'spacing-overlay margin-overlay';
    overlay.style.cssText = `
      position: fixed;
      pointer-events: none;
      z-index: 9996;
      background: rgba(255, 165, 0, 0.2);
      border: 1px solid rgba(255, 165, 0, 0.5);
      left: ${rect.left + window.scrollX - margin.left}px;
      top: ${rect.top + window.scrollY - margin.top}px;
      width: ${rect.width + margin.left + margin.right}px;
      height: ${rect.height + margin.top + margin.bottom}px;
    `;
    
    // 添加标签
    const label = document.createElement('div');
    label.textContent = `M: ${margin.top}/${margin.right}/${margin.bottom}/${margin.left}`;
    label.style.cssText = `
      position: absolute;
      top: -20px;
      right: 0;
      background: rgba(255, 165, 0, 0.8);
      color: white;
      padding: 2px 6px;
      font-size: 10px;
      border-radius: 3px;
    `;
    
    overlay.appendChild(label);
    document.body.appendChild(overlay);
    this.overlays.push(overlay);
  }
}

// 全局访问
if (import.meta.env.DEV) {
  window.spacingVisualizer = new SpacingVisualizer();
}
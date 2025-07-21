export class PrototypeTools {
  constructor() {
    this.init();
  }

  init() {
    if (!import.meta.env.DEV) return;
    
    this.addQuickActions();
    this.addComponentLibrary();
  }

  addQuickActions() {
    const toolbar = document.createElement('div');
    toolbar.id = 'prototype-toolbar';
    toolbar.innerHTML = `
      <div class="toolbar">
        <button onclick="prototypeTools.addTimelineItem()">+ 时间线项</button>
        <button onclick="prototypeTools.addLocationCard()">+ 位置卡片</button>
        <button onclick="prototypeTools.toggleDarkMode()">🌙 深色模式</button>
        <button onclick="prototypeTools.randomizeColors()">🎨 随机配色</button>
        <button onclick="prototypeTools.exportPrototype()">📤 导出原型</button>
      </div>
    `;
    
    const style = document.createElement('style');
    style.textContent = `
      .toolbar {
        position: fixed;
        bottom: 20px;
        right: 20px;
        display: flex;
        gap: 8px;
        background: rgba(0, 0, 0, 0.9);
        padding: 10px;
        border-radius: 8px;
        z-index: 9999;
      }
      .toolbar button {
        padding: 8px 12px;
        background: #3b82f6;
        color: white;
        border: none;
        border-radius: 4px;
        cursor: pointer;
        font-size: 12px;
      }
      .toolbar button:hover {
        background: #2563eb;
      }
    `;
    
    document.head.appendChild(style);
    document.body.appendChild(toolbar);
    
    window.prototypeTools = this;
  }

  addTimelineItem() {
    const container = document.getElementById('timeline-container');
    if (!container) return;
    
    const item = document.createElement('div');
    item.className = 'timeline-item fade-in';
    item.innerHTML = `
      <div class="timeline-time">新时间</div>
      <div class="timeline-connector">
        <div class="timeline-dot"></div>
        <div class="timeline-line"></div>
      </div>
      <div class="timeline-content">
        <div class="timeline-title">新地点</div>
        <div class="timeline-description">点击编辑描述</div>
        <div class="timeline-duration">⏱️ 1小时</div>
      </div>
    `;
    
    container.appendChild(item);
    this.makeEditable(item);
  }

  addLocationCard() {
    const container = document.querySelector('.location-list') || document.body;
    
    const card = document.createElement('div');
    card.className = 'location-card fade-in';
    card.innerHTML = `
      <div class="card-time-badge">新时间</div>
      <div class="card-sequence-badge">?</div>
      <h3>新位置</h3>
      <p>点击编辑描述</p>
    `;
    
    container.appendChild(card);
    this.makeEditable(card);
  }

  makeEditable(element) {
    const editableElements = element.querySelectorAll('.timeline-title, .timeline-description, h3, p');
    
    editableElements.forEach(el => {
      el.contentEditable = 'true';
      el.style.outline = 'none';
      
      el.addEventListener('focus', () => {
        el.style.background = 'rgba(59, 130, 246, 0.1)';
      });
      
      el.addEventListener('blur', () => {
        el.style.background = '';
      });
    });
  }

  toggleDarkMode() {
    document.body.classList.toggle('light-mode');
    
    if (document.body.classList.contains('light-mode')) {
      document.body.style.background = '#f9fafb';
      document.body.style.color = '#111827';
    } else {
      document.body.style.background = '#1f2937';
      document.body.style.color = '#ffffff';
    }
  }

  randomizeColors() {
    const colors = [
      '#ef4444', '#f97316', '#f59e0b', '#eab308',
      '#84cc16', '#22c55e', '#10b981', '#14b8a6',
      '#06b6d4', '#0ea5e9', '#3b82f6', '#6366f1',
      '#8b5cf6', '#a855f7', '#d946ef', '#ec4899'
    ];
    
    const elements = document.querySelectorAll('.timeline-dot, .card-time-badge, .timeline-time');
    
    elements.forEach(el => {
      const randomColor = colors[Math.floor(Math.random() * colors.length)];
      el.style.backgroundColor = randomColor;
    });
  }

  exportPrototype() {
    const html = document.documentElement.outerHTML;
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    
    const a = document.createElement('a');
    a.href = url;
    a.download = `prototype-${new Date().toISOString().slice(0, 10)}.html`;
    a.click();
    
    URL.revokeObjectURL(url);
  }
}

// 自动初始化
if (import.meta.env.DEV) {
  new PrototypeTools();
}
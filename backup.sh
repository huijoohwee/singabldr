#!/bin/bash

# MAPSXPLR项目自动备份脚本
# 使用方法: ./backup.sh [backup-type]

set -e

PROJECT_DIR="/Users/huijoohwee/Documents/GitHub/299_project-test/PRJT0001_MAPSXPLR_202507201916-v0.0.1"
BACKUP_DIR="/Users/huijoohwee/Documents/GitHub/299_project-test/backups"
TIMESTAMP=$(date +%Y%m%d%H%M)
BACKUP_TYPE=${1:-"full"}

echo "🔒 开始执行MAPSXPLR项目备份..."
echo "备份类型: $BACKUP_TYPE"
echo "时间戳: $TIMESTAMP"

# 创建备份目录 - 修复版本
mkdir -p "$BACKUP_DIR/files/$TIMESTAMP"
mkdir -p "$BACKUP_DIR/git/$TIMESTAMP"
mkdir -p "$BACKUP_DIR/docs/$TIMESTAMP"
mkdir -p "$BACKUP_DIR/config/$TIMESTAMP"

cd "$PROJECT_DIR"

# 1. 文件备份
if [ "$BACKUP_TYPE" = "full" ] || [ "$BACKUP_TYPE" = "files" ]; then
    echo "📁 执行文件备份..."
    tar -czf "$BACKUP_DIR/files/$TIMESTAMP/project-$TIMESTAMP.tar.gz" \
        --exclude='node_modules' \
        --exclude='.git' \
        --exclude='dist' \
        --exclude='.astro' \
        .
    echo "✅ 文件备份完成"
fi

# 2. Git备份
if [ "$BACKUP_TYPE" = "full" ] || [ "$BACKUP_TYPE" = "git" ]; then
    echo "🔧 执行Git备份..."
    
    # 提交当前更改
    git add .
    git commit -m "backup: 自动备份 $TIMESTAMP" || true
    
    # 创建备份分支
    git checkout -b "backup/auto-$TIMESTAMP" || true
    git push origin "backup/auto-$TIMESTAMP" || true
    git checkout main
    
    # 导出Git历史
    git log --oneline > "$BACKUP_DIR/git/$TIMESTAMP/git-history.txt"
    git branch -a > "$BACKUP_DIR/git/$TIMESTAMP/branches.txt"
    git tag > "$BACKUP_DIR/git/$TIMESTAMP/tags.txt"
    
    echo "✅ Git备份完成"
fi

# 3. 配置备份
if [ "$BACKUP_TYPE" = "full" ] || [ "$BACKUP_TYPE" = "config" ]; then
    echo "⚙️ 执行配置备份..."
    
    cp package.json "$BACKUP_DIR/config/$TIMESTAMP/"
    cp tsconfig.json "$BACKUP_DIR/config/$TIMESTAMP/"
    cp astro.config.mjs "$BACKUP_DIR/config/$TIMESTAMP/"
    cp .env.example "$BACKUP_DIR/config/$TIMESTAMP/"
    
    # 生成依赖清单
    npm list --depth=0 > "$BACKUP_DIR/config/$TIMESTAMP/dependencies.txt" 2>/dev/null || true
    
    echo "✅ 配置备份完成"
fi

# 4. 文档备份
if [ "$BACKUP_TYPE" = "full" ] || [ "$BACKUP_TYPE" = "docs" ]; then
    echo "📚 执行文档备份..."
    
    cp README.md "$BACKUP_DIR/docs/$TIMESTAMP/"
    cp -r docs/ "$BACKUP_DIR/docs/$TIMESTAMP/" 2>/dev/null || true
    
    # 生成项目结构
    tree -I 'node_modules|.git|dist|.astro' > "$BACKUP_DIR/docs/$TIMESTAMP/structure.txt" 2>/dev/null || \
    find . -type f -not -path './node_modules/*' -not -path './.git/*' > "$BACKUP_DIR/docs/$TIMESTAMP/files.txt"
    
    echo "✅ 文档备份完成"
fi

# 5. 清理旧备份（保留最近10个）
echo "🧹 清理旧备份..."
find "$BACKUP_DIR" -name "*.tar.gz" -mtime +30 -delete 2>/dev/null || true
find "$BACKUP_DIR" -type d -empty -delete 2>/dev/null || true

echo "🎉 备份完成！"
echo "备份位置: $BACKUP_DIR"
echo "备份大小: $(du -sh $BACKUP_DIR | cut -f1)"

# 生成备份报告
cat > "$BACKUP_DIR/backup-report-$TIMESTAMP.txt" << EOF
MAPSXPLR项目备份报告
==================

备份时间: $(date)
备份类型: $BACKUP_TYPE
项目版本: v0.0.2-beta-preview

备份内容:
- 项目文件: $([ -f "$BACKUP_DIR/files/$TIMESTAMP/project-$TIMESTAMP.tar.gz" ] && echo "✅" || echo "❌")
- Git历史: $([ -f "$BACKUP_DIR/git/$TIMESTAMP/git-history.txt" ] && echo "✅" || echo "❌")
- 配置文件: $([ -f "$BACKUP_DIR/config/$TIMESTAMP/package.json" ] && echo "✅" || echo "❌")
- 文档资料: $([ -f "$BACKUP_DIR/docs/$TIMESTAMP/README.md" ] && echo "✅" || echo "❌")

备份位置: $BACKUP_DIR
总大小: $(du -sh $BACKUP_DIR | cut -f1)

EOF

echo "📋 备份报告已生成: $BACKUP_DIR/backup-report-$TIMESTAMP.txt"
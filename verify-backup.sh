#!/bin/bash

# 备份验证脚本

BACKUP_DIR="/Users/huijoohwee/Documents/GitHub/299_project-test/backups"
LATEST_BACKUP=$(ls -t "$BACKUP_DIR"/files/*/project-*.tar.gz 2>/dev/null | head -1)

if [ -z "$LATEST_BACKUP" ]; then
    echo "❌ 未找到备份文件"
    exit 1
fi

echo "🔍 验证最新备份: $LATEST_BACKUP"

# 检查备份文件完整性
if tar -tzf "$LATEST_BACKUP" >/dev/null 2>&1; then
    echo "✅ 备份文件完整性验证通过"
else
    echo "❌ 备份文件损坏"
    exit 1
fi

# 检查关键文件
KEY_FILES=("package.json" "src/pages/index.astro" "src/components/Map/MapExplorer.vue")

for file in "${KEY_FILES[@]}"; do
    if tar -tzf "$LATEST_BACKUP" | grep -q "$file"; then
        echo "✅ 关键文件存在: $file"
    else
        echo "❌ 关键文件缺失: $file"
    fi
done

echo "🎉 备份验证完成"
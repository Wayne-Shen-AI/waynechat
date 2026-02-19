#!/bin/bash

# GitHub Push Helper Script
# 使用方法: ./push_to_github.sh YOUR_TOKEN

if [ -z "$1" ]; then
    echo "❌ 错误：请提供 GitHub Personal Access Token"
    echo ""
    echo "使用方法:"
    echo "  ./push_to_github.sh YOUR_TOKEN"
    echo ""
    echo "获取 Token 的步骤:"
    echo "  1. 访问: https://github.com/settings/tokens"
    echo "  2. 点击 'Generate new token (classic)'"
    echo "  3. 选择 'repo' 权限"
    echo "  4. 复制生成的 token (以 ghp_ 开头)"
    echo ""
    exit 1
fi

TOKEN=$1
USERNAME="Wayne-Shen-AI"
REPO="waynechat"

echo "🚀 准备推送到 GitHub..."
echo "📦 仓库: https://github.com/$USERNAME/$REPO"
echo ""

# 设置远程 URL（包含 token）
git remote set-url origin "https://$USERNAME:$TOKEN@github.com/$USERNAME/$REPO.git"

# 推送到 GitHub
echo "⬆️  正在推送代码..."
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ 推送成功！"
    echo "🔗 查看仓库: https://github.com/$USERNAME/$REPO"

    # 清理 URL 中的 token（安全起见）
    git remote set-url origin "https://github.com/$USERNAME/$REPO.git"
    echo "🔒 已清理远程 URL 中的 token"
else
    echo ""
    echo "❌ 推送失败，请检查："
    echo "  1. Token 是否正确"
    echo "  2. Token 是否有 'repo' 权限"
    echo "  3. 仓库 https://github.com/$USERNAME/$REPO 是否存在"
fi

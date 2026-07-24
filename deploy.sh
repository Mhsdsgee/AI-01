#!/bin/bash

# Dizi AI - Deploy to GitHub Mhsdsgee/AI-01
# Скрипт для быстрого развертывания на GitHub

set -e

echo "🚀 Dizi AI - Deploy to GitHub"
echo "=============================="
echo ""

# Проверяем что находимся в правильной папке
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found"
    echo "Please run from /vercel/share/v0-project directory"
    exit 1
fi

# Проверяем TypeScript
echo "✓ Checking TypeScript..."
pnpm tsc --noEmit > /dev/null 2>&1 || {
    echo "❌ TypeScript errors found"
    pnpm tsc --noEmit
    exit 1
}
echo "✓ TypeScript OK"

# Проверяем что все файлы готовы
echo ""
echo "✓ Checking files..."
required_files=(
    "public/monkey-cyborg-logo.png"
    "lib/model-monitor-service.ts"
    "components/chat/model-stats.tsx"
    "GITHUB_SETUP.md"
    "README_DIZI_AI.md"
    "QUICK_START.md"
)

for file in "${required_files[@]}"; do
    if [ ! -f "$file" ]; then
        echo "❌ Missing: $file"
        exit 1
    fi
    echo "  ✓ $file"
done

echo ""
echo "✓ All files ready!"

# Проверяем git
echo ""
echo "✓ Checking git..."

if ! git rev-parse --git-dir > /dev/null 2>&1; then
    echo "  ℹ Initializing git..."
    git init
fi

# Настраиваем git если нужно
if [ -z "$(git config --local user.name)" ]; then
    echo "  ℹ Configuring git user..."
    read -p "  Enter your name: " git_name
    read -p "  Enter your email: " git_email
    git config --local user.name "$git_name"
    git config --local user.email "$git_email"
    echo "  ✓ Git configured"
fi

# Проверяем remote
if ! git remote get-url origin > /dev/null 2>&1; then
    echo "  ℹ Adding GitHub remote..."
    git remote add origin https://github.com/Mhsdsgee/AI-01.git
    echo "  ✓ Remote added: github.com/Mhsdsgee/AI-01"
fi

echo "✓ Git ready"

# Показываем что будет коммичено
echo ""
echo "📋 Files to commit:"
git add .
git status --short | head -20 || true
if [ $(git status --short | wc -l) -gt 20 ]; then
    echo "  ... and $(( $(git status --short | wc -l) - 20 )) more"
fi

echo ""
read -p "Continue? (y/n) " -n 1 -r
echo

if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo "Aborted"
    exit 1
fi

# Коммитим
echo ""
echo "📝 Committing..."
git commit -m "feat: Complete Dizi AI platform

- Email and phone authentication (+79930660333)
- Cyborg monkey branding and logo
- Auto-routing by task complexity
- Real-time model monitoring (10 min checks)
- 50+ open-source models support
- Supabase integration with RLS
- GitHub sync support
- Live statistics widget
- Full documentation

Ready for deployment to production!" || echo "⚠️  Nothing to commit"

# Пушим
echo ""
echo "🚀 Pushing to GitHub..."
git push -u origin main

echo ""
echo "✅ Done!"
echo ""
echo "Your Dizi AI is now on GitHub:"
echo "https://github.com/Mhsdsgee/AI-01"
echo ""
echo "Next steps:"
echo "1. Deploy to Vercel: vercel deploy"
echo "2. Or use: https://vercel.com/new to connect your repo"
echo ""

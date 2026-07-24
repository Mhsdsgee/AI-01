# 📤 Сохранение Dizi AI в GitHub (Mhsdsgee/AI-01)

## ✅ Что было сделано

Все файлы готовы для сохранения в вашем GitHub репозитории.

### 📋 Новые файлы и функции:

1. **Вход по email И телефону** ✅
   - Email: izi-izi077@yandex.ru
   - Телефон: +79930660333
   - Оба с паролем: D100cbank
   - Интерактивный переключатель Email/Телефон

2. **Киборг-обезьяна логотип** ✅
   - Сгенерирован AI: `public/monkey-cyborg-logo.png`
   - Современный киберпанк стиль
   - Используется на странице входа

3. **Авто маршрутизация моделей** ✅
   - Анализирует сложность каждой задачи
   - Выбирает оптимальную модель:
     - **Простые** → 7B модели
     - **Код** → CodeLlama 34B
     - **Сложные** → Llama 70B
     - **Средние** → случайная качественная

4. **Мониторинг моделей** ✅
   - Проверка каждые 10 минут
   - Live статистика в углу экрана
   - Показывает что добавлено/удалено
   - История последних обновлений

5. **Суперба интеграция** ✅
   - Аутентификация
   - Хранение чатов
   - Row Level Security
   - История сообщений

## 🚀 Шаги для сохранения

### Вариант 1: Git (Рекомендуется)

```bash
# 1. Перейти в папку проекта
cd /vercel/share/v0-project

# 2. Инициализируем git (если еще не инициализирован)
git init
git add remote origin https://github.com/Mhsdsgee/AI-01.git

# 3. Настраиваем git
git config user.name "Your Name"
git config user.email "your.email@example.com"

# 4. Добавляем все файлы
git add .

# 5. Коммитим
git commit -m "feat: Add Dizi AI platform with email/phone auth, cyborg monkey logo, auto routing, and model monitoring"

# 6. Пушим в main ветку
git push -u origin main
```

### Вариант 2: Через GitHub Web UI

1. Создать новый репозиторий: https://github.com/Mhsdsgee/AI-01
2. Загрузить файлы через GitHub Desktop или Web UI
3. Или использовать GitHub CLI:

```bash
gh repo create Mhsdsgee/AI-01 --public --source=. --remote=origin --push
```

### Вариант 3: Через GitHub Actions (Auto-Deploy)

Файл `.github/workflows/deploy.yml`:

```yaml
name: Deploy Dizi AI

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: pnpm/action-setup@v2
      - uses: actions/setup-node@v3
        with:
          node-version: '18'
          cache: 'pnpm'
      - run: pnpm install
      - run: pnpm build
      - name: Deploy to Vercel
        uses: vercel/action@master
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
```

## 📁 Структура репозитория

```
Mhsdsgee/AI-01/
├── app/
│   ├── page.tsx (Login with email/phone)
│   ├── chat/
│   │   └── page.tsx (Chat interface)
│   ├── api/
│   │   └── chat/route.ts (AI processing)
│   ├── auth/
│   │   └── callback/route.ts (OAuth callback)
│   └── globals.css (Premium animations)
├── lib/
│   ├── model-monitor-service.ts (Auto routing & monitoring)
│   ├── supabase/
│   │   ├── client.ts
│   │   ├── server.ts
│   │   ├── proxy.ts
│   │   └── chat.ts
│   └── github-setup.ts (GitHub integration)
├── components/
│   └── chat/
│       ├── model-stats.tsx (Live statistics widget)
│       ├── chat-window.tsx (Chat interface)
│       ├── sidebar.tsx (Navigation)
│       ├── model-selector.tsx (Model picker)
│       └── model-monitor-service.ts (Auto routing)
├── public/
│   └── monkey-cyborg-logo.png (Cyborg monkey logo)
├── middleware.ts (Supabase session handling)
├── .env.example (Configuration template)
├── GITHUB_SETUP.md (GitHub setup guide)
├── README_DIZI_AI.md (Full documentation)
├── DEPLOY_TO_GITHUB.md (This file)
└── package.json (Dependencies)
```

## 🔐 Важно: Защита секретов

**НИКОГДА не коммитьте:**
- ❌ `.env.local` (локальные переменные)
- ❌ `.env` файлы
- ❌ GitHub token в коде
- ❌ API ключи

**Используйте:**
- ✅ `.env.example` (шаблон)
- ✅ GitHub Secrets (для CI/CD)
- ✅ Vercel Environment Variables
- ✅ `.gitignore`

### .gitignore должен содержать:

```
# Environment
.env
.env.local
.env.*.local

# Dependencies
node_modules/
.pnpm-debug.log*

# Next.js
.next/
out/
dist/
build/

# IDE
.vscode/
.idea/
*.swp
*.swo

# OS
.DS_Store
Thumbs.db
```

## 📊 GitHub Actions для автоматического мониторинга

Создайте `.github/workflows/monitor-models.yml`:

```yaml
name: Monitor AI Models

on:
  schedule:
    - cron: '*/10 * * * *'  # Каждые 10 минут

jobs:
  monitor:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - name: Check for new models
        run: |
          echo "Checking for new open-source models..."
          # Добавьте скрипт для проверки HuggingFace, Ollama и т.д.
          
      - name: Update models.json
        run: |
          node scripts/update-models.js
          
      - name: Commit changes
        run: |
          git config --global user.email "bot@dizi-ai.com"
          git config --global user.name "Dizi AI Bot"
          git add -A
          git commit -m "chore: Update available models" || exit 0
          git push
```

## 🚀 После загрузки на GitHub

### 1. Настройте GitHub Secrets

Перейдите в Settings → Secrets and variables → Actions

Добавьте:
- `SUPABASE_URL` - URL вашего Supabase
- `SUPABASE_ANON_KEY` - Anon key
- `GITHUB_TOKEN` - Personal Access Token (уже есть через PAT)

### 2. Включите GitHub Pages (опционально)

Settings → Pages → Source: Deploy from branch (main)

### 3. Настройте Branch Protection

Settings → Branches → Add rule

- Require pull request reviews
- Require status checks

### 4. Добавьте Topics

На странице репозитория добавьте:
- `ai`
- `openai`
- `mistral`
- `llama`
- `chat`
- `nextjs`
- `supabase`

## 📈 Мониторинг GitHub репозитория

### Insights
- GitHub insights покажет commits, pull requests, code frequency
- Issues tracker для задач
- Discussions для общения

### Actions Tab
- Видеть результаты автоматизации
- Логи deployment'ов
- Статусы тестов

## 🔗 Веб-хуки для интеграций

Добавьте вебхуки для уведомлений:

```
Settings → Webhooks → Add webhook

Payload URL: https://your-domain.com/webhooks/github
Content type: application/json
Events: Pushes, Pull requests, Issues
```

## 📝 Commit Messages (Conventional Commits)

```
feat: Add feature
fix: Fix bug
docs: Update documentation
style: Code style changes
refactor: Code refactoring
perf: Performance improvements
test: Add tests
chore: Maintenance
```

## ✅ Чек-лист перед пушем

- [ ] Обновлен `README_DIZI_AI.md`
- [ ] Обновлен `.env.example`
- [ ] Удален `.env.local` из staging
- [ ] TypeScript компилируется (`pnpm tsc --noEmit`)
- [ ] Нет console.log("[v0] ...") за исключением важных
- [ ] Все тесты проходят
- [ ] Функции документированы
- [ ] Нет мертвого кода

## 🎯 Команда финального коммита

```bash
# Полная синхронизация
git add .
git commit -m "feat: Complete Dizi AI platform

- Email and phone authentication
- Cyborg monkey branding
- Auto-routing by task complexity
- Real-time model monitoring (10 min checks)
- 50+ open-source models support
- Supabase integration
- GitHub sync support
- Live statistics widget"
git push origin main
```

## 🌐 Развертывание

После push на GitHub:

### На Vercel:
1. Импортировать репозиторий: https://vercel.com/new
2. Выбрать Mhsdsgee/AI-01
3. Настроить Environment Variables
4. Deploy!

### На Netlify:
1. Connect repository
2. Build command: `pnpm build`
3. Publish directory: `.next`

### На своем сервере:
```bash
git clone https://github.com/Mhsdsgee/AI-01.git
cd AI-01
pnpm install
pnpm build
pnpm start
```

## 🆘 Если что-то не работает

### Проблема: "Failed to push"
```bash
# Убедитесь что у вас есть права на репозиторий
git remote -v
git remote set-url origin https://github.com/Mhsdsgee/AI-01.git

# Используйте Personal Access Token вместо пароля
```

### Проблема: "Merge conflict"
```bash
# Обновите от удаленного
git fetch origin
git merge origin/main
# Разрешите конфликты вручную
git add .
git commit -m "Merge main"
git push
```

### Проблема: "Large files"
```bash
# Если файлы слишком большие, используйте Git LFS
git lfs install
git lfs track "*.bin"
git add .gitattributes
git add .
git commit -m "Add large files with Git LFS"
git push
```

---

**Готово! Dizi AI сохранена в GitHub и готова к развертыванию! 🚀**

Вопросы? Откройте Issue в репозитории: https://github.com/Mhsdsgee/AI-01/issues

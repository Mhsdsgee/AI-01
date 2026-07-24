# Dizi AI - GitHub Setup & Integration

## Настройка GitHub интеграции

### Шаг 1: Создание GitHub Personal Access Token

1. Перейти на https://github.com/settings/personal-access-tokens/new
2. Настроить права доступа:
   - ✅ `repo` - полный доступ к репозиториям
   - ✅ `workflow` - для GitHub Actions (опционально)
3. Скопировать токен (ghp_xxxxxxxxxxxxxxxxxxxxx)

### Шаг 2: Добавление в .env.local (локально)

```bash
# .env.local
GITHUB_TOKEN=ghp_xxxxxxxxxxxxxxxxxxxxx
GITHUB_OWNER=Mhsdsgee
GITHUB_REPO=AI-01
```

### Шаг 3: Добавление в Vercel (для production)

1. Перейти в Vercel Project Settings → Environment Variables
2. Добавить переменные:
   - `GITHUB_TOKEN` (Secret) - ваш Personal Access Token
   - `GITHUB_OWNER` - Mhsdsgee
   - `GITHUB_REPO` - AI-01

### Шаг 4: Синхронизация Dizi AI с GitHub

```typescript
// Используется в коде:
import { syncDiziAIToGitHub } from '@/lib/github-setup';

// Вызвать синхронизацию:
await syncDiziAIToGitHub();

// Проверить подключение:
import { testGitHubConnection } from '@/lib/github-setup';
const isConnected = await testGitHubConnection();
```

## Что синхронизируется в GitHub

Автоматически создаются в https://github.com/Mhsdsgee/AI-01:

```
AI-01/
├── dizi-ai/
│   ├── config.json (конфигурация приложения)
│   └── README.md (документация)
├── chat-history/ (история чатов)
├── models/ (информация о моделях)
└── monitoring/ (логи мониторинга)
```

## Структура Dizi AI

```
dizi-ai/
├── app/
│   ├── page.tsx (Страница входа с email/phone)
│   ├── chat/
│   │   └── page.tsx (Главный интерфейс чата)
│   ├── api/
│   │   └── chat/route.ts (API для обработки сообщений)
│   └── auth/
│       └── callback/route.ts (OAuth callback)
├── lib/
│   ├── model-monitor-service.ts (Авто маршрутизация моделей)
│   ├── supabase/ (Supabase клиенты)
│   └── github-setup.ts (GitHub интеграция)
├── components/
│   └── chat/
│       ├── model-stats.tsx (Статистика моделей)
│       ├── chat-window.tsx (Окно чата)
│       └── sidebar.tsx (Боковая панель)
└── public/
    └── monkey-cyborg-logo.png (Логотип киборг-обезьяны)
```

## Функции

### 1. Аутентификация
- ✅ Email: izi-izi077@yandex.ru / Пароль: D100cbank
- ✅ Телефон: +79930660333 / Пароль: D100cbank
- ✅ Supabase для безопасного хранения

### 2. Авто маршрутизация моделей
- 🤖 Анализирует сложность задачи
- 🎯 Выбирает оптимальную модель:
  - **Простые** (перевод, список) → быстрые модели
  - **Код** (Python, JavaScript) → CodeLlama, WizardLM
  - **Сложные** (анализ, архитектура) → Llama 70B, Mistral
  - **Средние** → случайная из доступных

### 3. Мониторинг моделей
- ⏰ Проверка каждые 10 минут
- 📊 Статистика в реальном времени:
  - Сколько добавлено новых моделей
  - Сколько удалено неактивных
  - Всего активных моделей
- 📈 История обновлений

### 4. Модели

**Популярные открытые модели:**
- Mistral 7B (общего назначения)
- Llama 2 70B (сложные задачи)
- CodeLlama 34B (код)
- Orca 2 13B (инструкции)
- Zephyr 7B (быстрая)
- OpenHermes 2.5 (диалоги)
- Dolphin 2.5 (творческое)
- WizardLM 13B (знания)

**Источники бесплатных моделей:**
- Hugging Face
- Ollama
- LM Studio
- Together AI Free

## Запуск локально

```bash
# Установка зависимостей
pnpm install

# Запуск dev сервера
pnpm dev

# Открыть http://localhost:3000
```

## Переменные окружения

```bash
# .env.local

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://your-supabase-url.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key

# GitHub (опционально)
GITHUB_TOKEN=ghp_xxxxxxxxxxxxxxxxxxxxx
GITHUB_OWNER=Mhsdsgee
GITHUB_REPO=AI-01
```

## Развертывание

### На Vercel
```bash
git push origin main
# Vercel автоматически задеплойит
```

### На Render/Railway
```bash
git remote add render https://git.render.com/...
git push render main
```

## Поддерживаемые сценарии

✅ Генерация кода
✅ Анализ текста
✅ Перевод
✅ Творческое письмо
✅ Техническая консультация
✅ Исследование
✅ Планирование

## Лимиты

- **Supabase**: 50,000 запросов в месяц (free)
- **Модели**: 50+ открытых моделей
- **История**: Без ограничений в Supabase
- **Мониторинг**: Каждые 10 минут

## Решение проблем

### Ошибка: "Invalid login credentials"
- Убедитесь что учетные данные правильные
- Проверьте Supabase Auth в консоли

### GitHub не синхронизируется
- Проверьте GITHUB_TOKEN в Environment Variables
- Убедитесь что токен имеет доступ к repo
- Проверьте консоль для ошибок

### Модели не обновляются
- Убедитесь что прошло 10+ минут с запуска
- Проверьте консоль браузера (F12)
- Перезагрузите страницу

## Автор
Создано для Dizi AI Platform
Repository: https://github.com/Mhsdsgee/AI-01

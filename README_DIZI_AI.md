# 🤖 Dizi AI - Premium AI Platform

**Современный аналог v0 с 50+ мощными AI моделями, автоматической маршрутизацией и мониторингом в реальном времени.**

![Dizi AI](public/monkey-cyborg-logo.png)

## 🎯 Основные возможности

### ✨ Аутентификация
- 📧 **Email вход**: izi-izi077@yandex.ru
- 📱 **Телефон**: +79930660333 (оба: пароль D100cbank)
- 🔐 **Supabase**: Безопасное хранение учетных данных

### 🤖 50+ AI Модели
Автоматически подбираются по сложности задачи:

| Тип | Модели | Назначение |
|-----|--------|-----------|
| **Быстрые** | Zephyr, Orca | Простые задачи |
| **Универсальные** | Mistral, OpenHermes | Общего назначения |
| **Мощные** | Llama 70B, CodeLlama | Сложный анализ, код |
| **Специализированные** | CodeLlama, WizardLM | Программирование |

### 🧠 Авто маршрутизация
```
Ваша задача → Анализ сложности → Выбор оптимальной модели → Ответ
```

Система автоматически определяет:
- ✅ **Простые** (перевод, список) → 7B модели (быстро)
- ✅ **Код** (Python, JS) → CodeLlama 34B (специализированно)
- ✅ **Сложные** (архитектура, анализ) → Llama 70B (мощно)
- ✅ **Средние** → Случайная качественная модель

### 📊 Мониторинг моделей
- ⏰ **Каждые 10 минут** автоматически проверяет новые модели
- 📈 **Live статистика**:
  - Сколько моделей добавлено
  - Сколько удалено (неактивные)
  - Всего доступных
- 🔄 **История обновлений** (последние 5 проверок)

Источники бесплатных открытых моделей:
- Hugging Face
- Ollama
- Together AI
- LM Studio

### 💬 Чат как v0
- 📱 **Sidebar** - история чатов и проекты
- 💬 **ChatWindow** - интерфейс общения
- 🎨 **Preview** - результаты в реальном времени
- 📝 **Model Selector** - выбор модели или авто режим

## 🚀 Быстрый старт

### Локально

```bash
# 1. Клонируем репозиторий
git clone https://github.com/Mhsdsgee/AI-01.git
cd AI-01

# 2. Устанавливаем зависимости
pnpm install

# 3. Настраиваем переменные (см. .env.example)
cp .env.example .env.local

# 4. Запускаем dev сервер
pnpm dev

# 5. Открываем http://localhost:3000
```

### На Vercel

```bash
# Просто push в main ветку
git push origin main

# Vercel автоматически задеплойит
# https://dizi-ai.vercel.app
```

## 🏗️ Архитектура

```
Dizi AI
├── 🎨 Frontend (Next.js 16 + React)
│   ├── Login Page (Email/Phone)
│   ├── Chat Interface
│   ├── Model Selector
│   └── Stats Dashboard
│
├── 🧠 Backend (Next.js API Routes)
│   ├── Chat API (/api/chat)
│   ├── Models API (/api/models)
│   ├── Auth Callback (/api/auth/callback)
│   └── Monitoring API
│
├── 💾 Database (Supabase PostgreSQL)
│   ├── auth.users (Supabase Auth)
│   ├── chat_sessions (Истории)
│   ├── chat_messages (Сообщения)
│   └── model_stats (Статистика)
│
└── 🤖 AI Services
    ├── Model Monitor Service (Каждые 10 мин)
    ├── Auto Router (По сложности)
    └── Model Selector (Интеллектуальный выбор)
```

## 🛠️ Технологический стек

### Frontend
- ⚡ **Next.js 16** - React фреймворк
- 🎨 **Tailwind CSS** - Современный стиль
- 🌈 **Glassmorphism** - Премиум дизайн
- ⚙️ **TypeScript** - Типизированность

### Backend
- 🔐 **Supabase** - БД + Аутентификация
- 🚀 **Vercel Edge Functions** - Серверные маршруты
- 🤖 **AI SDK** - Работа с моделями
- 📊 **Custom Monitoring** - Отслеживание

### DevOps
- 📦 **pnpm** - Package manager
- 🔄 **GitHub Actions** - CI/CD
- 🚀 **Vercel** - Хостинг
- 💿 **GitHub** - Версионирование

## 📝 Примеры использования

### Простая задача (система выберет быструю модель)
```
Пользователь: "Переведи на английский: Привет, мир"
Система: Использует Zephyr 7B (30ms)
Ответ: "Hello, world"
```

### Задача по коду (система выберет CodeLlama)
```
Пользователь: "Напиши функцию для сортировки массива на Python"
Система: Использует CodeLlama 34B
Ответ: [специализированное решение]
```

### Сложный анализ (система выберет Llama 70B)
```
Пользователь: "Проанализируй архитектуру микросервисов"
Система: Использует Llama 2 70B (самая мощная)
Ответ: [детальный анализ]
```

## 🔐 Безопасность

✅ **Supabase Auth** - Защита учетных данных
✅ **Row Level Security** - Изоляция данных пользователей
✅ **Encrypted Tokens** - Безопасное хранение сессий
✅ **HTTPS Only** - Зашифрованное соединение
✅ **Environment Variables** - Скрытие чувствительных данных

## 📊 Статистика & Мониторинг

Компонент `ModelStats` в правом нижнем углу показывает:

```
📈 10 моделей ▼

Последнее обновление:
✅ +2 Добавлено (Neural Chat 7B, NeuralBeagle 14B)
❌ -1 Удалено (Old Model)
📊 Всего: 10 активных

История:
14:35:22 - +2/-1 | Всего: 10
14:25:10 - +1/-0 | Всего: 9
14:15:45 - +0/-2 | Всего: 8
```

## 🔧 Переменные окружения

```bash
# .env.local

# Supabase
NEXT_PUBLIC_SUPABASE_URL=https://xxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJxx...

# GitHub (для синхронизации в Mhsdsgee/AI-01)
GITHUB_TOKEN=ghp_xxxxxxxxxxxx (Secret)
GITHUB_OWNER=Mhsdsgee
GITHUB_REPO=AI-01
```

## 📱 Поддерживаемые платформы

- 💻 **Desktop** - Chrome, Firefox, Safari, Edge
- 📱 **Mobile** - iOS Safari, Android Chrome
- 🌐 **Веб** - Responsive дизайн
- 🚀 **PWA** - Оффлайн поддержка (планируется)

## 🎓 Обучение

### Как добавить новую модель?
Отредактируйте `POPULAR_MODELS` в `lib/model-monitor-service.ts`

### Как настроить GitHub?
Следуйте инструкциям в `GITHUB_SETUP.md`

### Как изменить логику маршрутизации?
Смотрите `selectModelByComplexity()` в `lib/model-monitor-service.ts`

## 🐛 Решение проблем

| Проблема | Решение |
|----------|---------|
| Ошибка входа | Проверьте email/телефон и пароль |
| Модели не обновляются | Подождите 10 минут, потом обновите страницу |
| GitHub не синхронизируется | Проверьте GITHUB_TOKEN в env vars |
| Медленные ответы | Система выбрала мощную модель, это может занять время |

## 🤝 Вклад

Приветствуются PR к https://github.com/Mhsdsgee/AI-01:
- Новые модели
- Улучшения маршрутизации
- Исправления ошибок
- Документация

## 📄 Лицензия

MIT - Свободное использование

## 🔗 Ссылки

- **GitHub**: https://github.com/Mhsdsgee/AI-01
- **GitHub Setup**: `GITHUB_SETUP.md`
- **Supabase Docs**: https://supabase.com/docs
- **Next.js Docs**: https://nextjs.org/docs
- **Tailwind Docs**: https://tailwindcss.com/docs

---

**Создано для Dizi AI - Premium Platform для разработки с AI**

🚀 **Начните использовать прямо сейчас** → http://localhost:3000

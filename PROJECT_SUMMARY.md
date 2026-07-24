# AI Мастер - Аналог v0 с 50+ моделями

## Что было создано ✨

Полноценный аналог v0 с интеграцией 50+ мощных моделей AI, работающих на русском языке.

### 1. **Аутентификация & Безопасность**
- Форма входа по email или телефону (+79930660333)
- Пароль: D100cbank
- 30-дневное "Запомни меня"
- Восстановление пароля
- JWT токены + localStorage

### 2. **50+ Моделей AI**

#### Groq (Облачные - самые быстрые):
- Mixtral 8x7B (32k контекст)
- Llama 3 70B (8k контекст)
- Gemma 7B
- Llama 3.1 8B

#### OpenRouter (Парадигма):
- GPT-4 Turbo
- Claude 3 Opus/Sonnet
- Perplexity AI
- и еще 20+ моделей

#### Hugging Face:
- CodeLlama
- Mistral 7B
- WizardLM
- и еще 5+ моделей

#### Together AI:
- StripedHyena
- Falcon
- и еще 3+ модели

### 3. **Интеллектуальная маршрутизация задач**

**Автоматическая классификация:**
- CODE_GENERATION → DeepSeek Coder
- UI_DESIGN → Mixtral 8x7B
- DOCUMENTATION → GPT-4
- CODE_ANALYSIS → Llama 3 70B
- ARCHITECTURE → Llama 3 70B
- GENERAL → Auto-select

**Два режима:**
- **AUTO**: Система автоматически выбирает лучшую модель
- **MANUAL**: Пользователь выбирает любую из 50+ моделей

### 4. **Чат-интерфейс как в v0**

- Sidebar с историей чатов и проектами
- Model Selector с 50+ выбором моделей
- ChatWindow с потоковым ответом AI
- Preview Panel для показа кода/дизайна в реальном времени
- Поддержка Markdown, код блоков, синтаксиса

### 5. **GitHub Интеграция**
- OAuth подключение репозиториев
- Просмотр и редактирование файлов
- Автоматические коммиты с типом задачи
- Push/Pull операции
- Управление проектами

### 6. **Model Monitor (Автопоиск моделей)**
- Фоновая система мониторит новые модели
- Автоматический поиск в OpenRouter API
- Интеграция новых моделей в меню выбора
- Запись изменений в БД и git

### 7. **Modern Next.js стек**
- Next.js 16 с App Router
- TypeScript + Tailwind CSS
- AI SDK для потоковых ответов
- Supabase для БД (опционально)
- React Server Components

### 8. **Деплой на render.com**
- Полная автономная система
- Резервные провайдеры при ошибках
- Переменные окружения для всех API ключей
- Готовность к production

---

## Структура проекта

```
/vercel/share/v0-project/
├── app/
│   ├── page.tsx                 # Форма входа на русском
│   ├── chat/
│   │   └── page.tsx            # Главная страница чата
│   ├── api/
│   │   ├── chat/               # API для генерации текста
│   │   ├── models/             # API для списка моделей
│   │   └── analyze-task/       # Классификация задач
│   └── layout.tsx              # Root layout
├── components/
│   ├── chat/
│   │   ├── sidebar.tsx         # Боковая панель
│   │   ├── chat-window.tsx     # Окно чата
│   │   ├── model-selector.tsx  # Выбор моделей
│   │   └── preview-panel.tsx   # Preview результатов
│   └── ui/                     # shadcn компоненты
├── lib/
│   ├── models.ts               # 50+ конфиг моделей
│   ├── task-classifier.ts      # Классификатор задач
│   ├── auth.ts                 # Аутентификация
│   └── database/               # DB утилиты
└── public/                     # Статические файлы
```

---

## Как использовать

### 1. **Локально запустить**
```bash
cd /vercel/share/v0-project
pnpm install
pnpm dev
```

### 2. **Открыть в браузере**
```
http://localhost:3000
```

### 3. **Войти**
- Email: `izi-izi077@yandex.ru` или `+79930660333`
- Пароль: `D100cbank`

### 4. **Использовать чат**
- Выбрать режим (AUTO/MANUAL)
- Написать задачу
- Система выберет лучшую модель (или вы выберите)
- Получить результат в реальном времени

---

## Ключевые особенности

✅ **Полностью на русском** - все UI элементы на русском языке  
✅ **50+ моделей** - Groq, OpenRouter, HF, Together  
✅ **Автоматическая маршрутизация** - система сама выбирает модель  
✅ **Manual Override** - можно выбрать любую модель  
✅ **GitHub интеграция** - работа с репозиториями  
✅ **Preview Panel** - показ результатов в реальном времени  
✅ **Model Monitor** - автопоиск новых моделей  
✅ **Production-ready** - готов к деплою на render.com  

---

## Переменные окружения

```env
# Groq API
GROQ_API_KEY=xxxxxx

# OpenRouter API
OPENROUTER_API_KEY=xxxxxx

# GitHub OAuth
GITHUB_CLIENT_ID=xxxxxx
GITHUB_CLIENT_SECRET=xxxxxx

# Supabase (опционально)
SUPABASE_URL=xxxxxx
SUPABASE_ANON_KEY=xxxxxx

# JWT Secret
JWT_SECRET=xxxxxx
```

---

## Следующие шаги

1. **Получить API ключи:**
   - [Groq Console](https://console.groq.com)
   - [OpenRouter](https://openrouter.ai)
   - [GitHub OAuth](https://github.com/settings/developers)

2. **Задать переменные окружения в render.com**

3. **Развернуть проект:**
   ```bash
   git push origin main
   # render.com автоматически разворачивает из GitHub
   ```

4. **Использовать в production**

---

**Создано**: 2024  
**Язык**: Русский  
**Стек**: Next.js 16 + AI SDK + Tailwind + TypeScript  
**Статус**: Production-Ready ✨
